#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""丝之歌地图 · 本地静态服务（可选）

交互地图直接双击 interactive-map.html 就能用（数据是同目录的 map-data.js，file:// 下能正常读）。
想用 http:// 打开（比如想在手机上通过局域网访问），跑这个脚本：

    python serve.py            # 默认 127.0.0.1:8765
    python serve.py 0.0.0.0 8080   # 监听所有网卡，换端口
"""
import http.server
import os
import socketserver
import sys

HERE = os.path.dirname(os.path.abspath(__file__))


def main():
    host = sys.argv[1] if len(sys.argv) > 1 else "127.0.0.1"
    port = int(sys.argv[2]) if len(sys.argv) > 2 else 8765

    class Handler(http.server.SimpleHTTPRequestHandler):
        def __init__(self, *a, **kw):
            super().__init__(*a, directory=HERE, **kw)

        def end_headers(self):
            self.send_header("Cache-Control", "no-cache")
            super().end_headers()

        def log_message(self, fmt, *args):
            pass

    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.TCPServer((host, port), Handler) as httpd:
        print("丝之歌地图已启动：")
        print("  http://%s:%d/index.html" % ("127.0.0.1" if host == "0.0.0.0" else host, port))
        print("按 Ctrl+C 停止。")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n已停止。")


if __name__ == "__main__":
    main()
