# -*- coding: utf-8 -*-
"""
批量归档 B 站空间（肝帝七叶 uid=2497217）的全部 opus
-> 每篇一个 md，图片统一放 images/，另生成 index.md
"""
import sys, os, re, json, time, argparse
sys.stdout.reconfigure(encoding="utf-8", errors="replace")
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "B站opus-肝帝七叶"))
import bili_opus as B            # 复用单篇解析/下载逻辑


def sanitize(s, n=60):
    s = re.sub(r'[\\/:*?"<>|\r\n\t]', "_", s).strip()
    return (s[:n] or "untitled")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("listfile", help="opus 列表 json")
    ap.add_argument("-o", "--out", default=os.path.join(HERE, "B站opus-肝帝七叶"))
    ap.add_argument("--delay", type=float, default=1.2)
    args = ap.parse_args()

    items = json.load(open(args.listfile, encoding="utf-8"))
    items.sort(key=lambda x: int(x["opus_id"]))
    out = args.out
    imgdir = os.path.join(out, "images")
    srcdir = os.path.join(out, "source")
    os.makedirs(imgdir, exist_ok=True)
    os.makedirs(srcdir, exist_ok=True)

    print(">> 共 %d 篇 opus" % len(items))

    # ---------- 1. 抓页面 ----------
    pages = []
    for i, it in enumerate(items, 1):
        oid = it["opus_id"]
        url = "https://www.bilibili.com/opus/%s" % oid
        html = None
        for attempt in range(3):
            try:
                html = B.fetch(url)
                break
            except Exception as e:
                print("   [重试%d] %s %s" % (attempt + 1, oid, repr(e)[:60]))
                time.sleep(2 + attempt * 2)
        if not html:
            print("   [失败] %s 无法获取" % oid)
            continue
        open(os.path.join(srcdir, "%s.html" % oid), "w", encoding="utf-8").write(html)
        try:
            info = B.parse_page(html)
        except Exception as e:
            print("   [解析失败] %s %s" % (oid, repr(e)[:70]))
            continue
        # 页面自身没标题时（如纯图片动态），用空间列表里的标题兜底
        lst_title = (it.get("title") or "").strip()
        if (not info["title"] or info["title"].endswith("的动态")
                or len(info["title"]) < 4) and lst_title:
            info["title"] = lst_title
        info["opus_id"] = oid
        info["url"] = url
        pages.append(info)
        print("   [%2d/%d] %-22s %s  (block %d)" %
              (i, len(items), oid, info["title"][:34], len(info["blocks"])))
        time.sleep(args.delay)

    # ---------- 2. 收集并下载图片（全局去重） ----------
    srcs = []
    for pg in pages:
        for b in pg["blocks"]:
            if b["t"] == "pic":
                srcs += b["srcs"]
        if pg["cover"]:
            srcs.append(pg["cover"])
    uniq, seen = [], set()
    for s in srcs:
        u = B.norm_img_url(s)
        if u not in seen:
            seen.add(u)
            uniq.append(s)
    print(">> 下载图片 %d 张 …" % len(uniq))
    with ThreadPoolExecutor(max_workers=6) as ex:
        results = list(ex.map(B.dl_one, [(s, imgdir) for s in uniq]))
    imgmap = {}
    fail = 0
    for r in results:
        if r["file"]:
            imgmap[r["url"]] = r["file"]
        else:
            fail += 1
            print("   [失败]", r["src"][-60:], r.get("err", ""))
    print("   成功 %d / 失败 %d" % (len(imgmap), fail))

    # ---------- 3. 生成 md ----------
    meta = []
    used_names = set()
    for idx, pg in enumerate(pages, 1):
        n = [1]
        body = B.render(pg["blocks"], imgmap, n)
        head = ["# %s" % pg["title"], ""]
        if pg["cover"] and B.norm_img_url(pg["cover"]) in imgmap:
            head.append("![封面](images/%s)" % imgmap[B.norm_img_url(pg["cover"])])
            head.append("")
        parts = []
        if pg["author"]:
            parts.append("作者: %s" % pg["author"])
        if pg["pub"]:
            parts.append("发布: %s" % pg["pub"])
        parts.append("离线抓取: %s" % time.strftime("%Y-%m-%d %H:%M"))
        head.append("> 来源: <%s>  |  %s" % (pg["url"], "  |  ".join(parts)))
        extra = []
        if pg["cv"]:
            extra.append("原专栏: cv%s" % pg["cv"])
        if pg["coll"]:
            extra.append(pg["coll"])
        if extra:
            head.append(">")
            head.append("> " + "  |  ".join(extra))
        head += ["", "---", ""]

        md = "\n".join(head + body).rstrip() + "\n"
        md = re.sub(r"\n{3,}", "\n\n", md)
        base = sanitize(pg["title"], 55)
        fn = base + ".md"
        k = 2
        while fn in used_names:
            fn = "%s(%d).md" % (base, k)
            k += 1
        used_names.add(fn)
        fp = os.path.join(out, fn)
        open(fp, "w", encoding="utf-8", newline="\n").write(md)
        npic = md.count("![")
        meta.append({"no": idx, "title": pg["title"], "file": fn,
                     "opus_id": pg["opus_id"], "url": pg["url"],
                     "author": pg["author"], "pub": pg["pub"],
                     "cv": pg["cv"], "pics": npic, "bytes": len(md)})
        print("   %-56s %6.1f KB  图 %d" % (fn[:56], len(md) / 1024, npic))

    # ---------- 4. index.md ----------
    L = ["# 肝帝七叶（B站 uid 2497217）· opus 全量离线归档", "",
         "> 空间: <https://space.bilibili.com/2497217/upload/opus>  |  "
         "抓取时间: %s  |  篇数: %d  |  图片: %d 张  |  合计 %.1f MB" %
         (time.strftime("%Y-%m-%d %H:%M"), len(meta), len(imgmap),
          sum(os.path.getsize(os.path.join(imgdir, f))
              for f in os.listdir(imgdir)) / 1024 / 1024),
         "", "| # | 标题 | 图 | 大小 | 原文 |", "|---|---|---|---|---|"]
    for m in meta:
        L.append("| %d | [%s](%s) | %d | %.1f KB | <%s> |" %
                 (m["no"], m["title"].replace("|", "／"), m["file"], m["pics"],
                  m["bytes"] / 1024, m["url"]))
    L.append("")
    open(os.path.join(out, "index.md"), "w", encoding="utf-8", newline="\n").write(
        "\n".join(L))
    print(">> index.md 已生成")
    json.dump(meta, open(os.path.join(out, "_meta.json"), "w", encoding="utf-8"),
              ensure_ascii=False, indent=1)


if __name__ == "__main__":
    main()
