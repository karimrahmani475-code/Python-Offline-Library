from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parent
ALLOWED_ROOT_FILES = {"index.html", "PROJECT_ROADMAP.md"}


class LibraryHandler(SimpleHTTPRequestHandler):
    """Serve only the frontend; keep backend data and project internals private."""

    def translate_path(self, path: str) -> str:
        requested = unquote(urlsplit(path).path).lstrip("/")
        candidate = (ROOT / requested).resolve()

        try:
            relative = candidate.relative_to(ROOT)
        except ValueError:
            return str(ROOT / "__not_found__")

        if not relative.parts:
            return str(ROOT)

        if relative.parts[0] == "assets":
            return str(candidate)

        if len(relative.parts) == 1 and relative.name in ALLOWED_ROOT_FILES:
            return str(candidate)

        return str(ROOT / "__not_found__")


if __name__ == "__main__":
    address = ("127.0.0.1", 8080)
    server = ThreadingHTTPServer(address, LibraryHandler)
    print("Python Offline Library is running at http://127.0.0.1:8080")
    print("Only index.html, assets/, and PROJECT_ROADMAP.md are served.")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nLibrary server stopped.")
    finally:
        server.server_close()
