"""Vendor the upstream Salt & Sanctuary map into assets/ssmap/.

Source: https://github.com/Kaszub09/SSMap — interactive map by Kaszub09,
built on the screenshot map by u/magicofgames.

The tile pyramid is re-encoded to WebP to cut transfer size. Everything else
is copied as-is. Run this only when the upstream map changes; the generated
files are committed to the site.

    python scripts/build-ssmap.py
"""
import io
import os
import shutil
import subprocess
import sys
import tempfile
import urllib.request
from PIL import Image

REPO = 'https://github.com/Kaszub09/SSMap.git'
RAW_MARKERS = 'https://raw.githubusercontent.com/Kaszub09/SSMap/master/markers.js'
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DST = os.path.join(ROOT, 'assets', 'ssmap')
QUALITY = 78


def fetch_upstream():
    """Clone the upstream repository shallowly into a temporary folder."""
    workdir = tempfile.mkdtemp(prefix='ssmap-')
    target = os.path.join(workdir, 'upstream')
    subprocess.run(['git', 'clone', '--depth', '1', REPO, target],
                   check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    return target


def copy_tree(src, rel):
    """Copy the files the site actually uses, skipping upstream extras."""
    source = os.path.join(src, rel)
    destination = os.path.join(DST, rel)
    os.makedirs(destination, exist_ok=True)
    for root, dirs, files in os.walk(source):
        dirs[:] = [d for d in dirs if d != '.git']
        for name in files:
            if name.endswith('.map') or name.endswith('-src.js') or name.endswith('-src.esm.js'):
                continue
            if name.startswith('context-menu') or name == 'README.md':
                continue
            s = os.path.join(root, name)
            d = os.path.join(destination, os.path.relpath(s, source))
            os.makedirs(os.path.dirname(d), exist_ok=True)
            shutil.copy2(s, d)


def convert_tiles(src):
    """Re-encode every tile to WebP, plus black placeholders for out-of-range requests."""
    source = os.path.join(src, 'tiles')
    destination = os.path.join(DST, 'tiles')
    count = 0
    total_src = 0
    total_out = 0
    for z in sorted(os.listdir(source), key=int):
        zdir = os.path.join(source, z)
        if not os.path.isdir(zdir):
            continue
        for x in sorted(os.listdir(zdir), key=int):
            xdir = os.path.join(zdir, x)
            out_dir = os.path.join(destination, z, x)
            os.makedirs(out_dir, exist_ok=True)
            for name in os.listdir(xdir):
                sp = os.path.join(xdir, name)
                dp = os.path.join(out_dir, os.path.splitext(name)[0] + '.webp')
                if os.path.exists(dp) and os.path.getmtime(dp) >= os.path.getmtime(sp):
                    total_src += os.path.getsize(sp)
                    total_out += os.path.getsize(dp)
                    count += 1
                    continue
                with Image.open(sp) as im:
                    buf = io.BytesIO()
                    im.convert('RGB').save(buf, 'WEBP', quality=QUALITY, method=4)
                    data = buf.getvalue()
                with open(dp, 'wb') as fh:
                    fh.write(data)
                total_src += os.path.getsize(sp)
                total_out += len(data)
                count += 1
    print('tiles: %d files, %.1f MB -> %.1f MB (webp q%d)'
          % (count, total_src / 1048576, total_out / 1048576, QUALITY))

    blank = Image.new('RGB', (256, 256), (0, 0, 0))
    for z in range(0, 8):
        n = 2 ** z
        for x in (-1, n):
            out_dir = os.path.join(destination, str(z), str(x))
            os.makedirs(out_dir, exist_ok=True)
            for y in range(-1, n + 1):
                dp = os.path.join(out_dir, str(y) + '.webp')
                if not os.path.exists(dp):
                    blank.save(dp, 'WEBP', quality=70, method=4)


def write_upstream_markers(src):
    """Store the upstream marker dump in the repo so builds stay offline."""
    target = os.path.join(ROOT, 'content', 'games', 'salt-and-sanctuary', 'map-upstream-markers.json')
    os.makedirs(os.path.dirname(target), exist_ok=True)
    markers_path = os.path.join(src, 'markers.js')
    if not os.path.exists(markers_path):
        urllib.request.urlretrieve(RAW_MARKERS, markers_path)
    print('upstream markers ->', target)


def main():
    if not os.path.isdir(os.path.join(DST, 'images')):
        upstream = fetch_upstream()
    else:
        print('assets/ssmap already vendored; pass --refresh to re-fetch upstream')
        upstream = None
    if upstream:
        for rel in ('images', 'scripts'):
            copy_tree(upstream, rel)
        convert_tiles(upstream)
        write_upstream_markers(upstream)
        shutil.rmtree(os.path.dirname(upstream), ignore_errors=True)
    print('vendored into', DST)


if __name__ == '__main__':
    main()
