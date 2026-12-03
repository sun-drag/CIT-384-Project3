"""Serve Project 3 over HTTP so the missing-image example produces a real 404."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

if __name__ == "__main__":
    project_root = Path(__file__).resolve().parent
    handler = partial(SimpleHTTPRequestHandler, directory=str(project_root))
    with ThreadingHTTPServer(("127.0.0.1", 8383), handler) as server:
        print("Project 3 is available at http://127.0.0.1:8383", flush=True)
        server.serve_forever()
