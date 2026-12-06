#!/usr/bin/env python3
"""Serve the score app on localhost and open it in the default browser.

Usage:
    python3 launch.py [--port PORT] [--no-browser]

Serves the web/ folder over HTTP on 127.0.0.1. Browsers only allow microphone
access on localhost or HTTPS, and they block loading score files from disk
when the HTML is opened directly, so the app is served rather than opened as a file.
"""

import argparse
import functools
import http.server
import socketserver
import threading
import webbrowser
from pathlib import Path

ROOT = Path(__file__).resolve().parent
WEB_DIR = ROOT / "web"
HOST = "127.0.0.1"


def main() -> None:
    parser = argparse.ArgumentParser(description="Run the score app locally.")
    parser.add_argument("--port", type=int, default=8000, help="port to serve on (default 8000)")
    parser.add_argument("--no-browser", action="store_true", help="don't open a browser window")
    args = parser.parse_args()

    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(WEB_DIR))

    # Serve the web folder. Score and annotation folders are added here once the
    # app loads them; for now only web/ is exposed.
    class Server(socketserver.ThreadingTCPServer):
        allow_reuse_address = True

    url = f"http://{HOST}:{args.port}/"
    with Server((HOST, args.port), handler) as httpd:
        print(f"Score app running at {url}")
        print("Press Ctrl+C to stop.")
        if not args.no_browser:
            threading.Timer(0.5, webbrowser.open, args=(url,)).start()
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nStopped.")


if __name__ == "__main__":
    main()
