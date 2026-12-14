"""Read-only check of both O'Crêpe hosts against an independently verified Git SHA."""
import json
import re
import sys
import unicodedata
from html.parser import HTMLParser
from concurrent.futures import ThreadPoolExecutor
from urllib.error import HTTPError
from urllib.parse import urlsplit
from urllib.request import HTTPRedirectHandler, Request, build_opener

HOSTS = ("ocrepe.ca", "www.ocrepe.ca")


class BrandText(HTMLParser):
    """Read page text, not serialized application data or CSS."""
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.ignored = []
        self.parts = []

    def handle_starttag(self, tag, attrs):
        if tag in ("script", "style", "template"):
            self.ignored.append(tag)

    def handle_endtag(self, tag):
        if self.ignored and self.ignored[-1] == tag:
            self.ignored.pop()

    def handle_data(self, data):
        if not self.ignored:
            self.parts.append(data)


def brand_contamination(page):
    parser = BrandText()
    parser.feed(page)
    parser.close()
    text = unicodedata.normalize("NFKC", " ".join(parser.parts)).casefold()
    text = re.sub(r"\s+", " ", text)
    markers = {
        "NDG address conflict": r"\b6280\s*(?:av(?:enue)?\.?\s*)?somerled\b",
        "foreign support label": r"\b(?:appeler|call)\s+bmbd\b",
        "foreign menu item": r"\b(?:poutine classique|sous[- ]marin steak|assiette mixte\s*[—–-]?\s*shish taouk)\b",
    }
    return next((label for label, pattern in markers.items() if re.search(pattern, text)), None)


class CanonicalRedirect(HTTPRedirectHandler):
    """Only a canonical HTTPS redirect between the two names, on the same path."""

    def redirect_request(self, req, fp, code, msg, headers, newurl):
        new = urlsplit(newurl)
        old = urlsplit(req.full_url)
        if (new.scheme != "https" or new.netloc not in HOSTS
                or new.path != old.path or new.query or new.fragment):
            return None
        return super().redirect_request(req, fp, code, msg, headers, newurl)


def check(host, sha):
    opener = build_opener(CanonicalRedirect())
    for path in ("/healthz", "/", "/menu", "/locations", "/contact", "/order"):
        url = "https://" + host + path
        try:
            req = Request(url, headers={"Cache-Control": "no-cache"})
            with opener.open(req, timeout=15) as response:
                if response.status != 200:
                    raise ValueError("HTTP " + str(response.status))
                if path == "/healthz":
                    if response.headers.get_content_type() != "application/json":
                        raise ValueError("expected JSON")
                    body = json.loads(response.read(8193))
                    if (not isinstance(body, dict) or body.get("service") != "ocrepe"
                            or body.get("status") != "ok" or body.get("commit") != sha):
                        raise ValueError("service, status or commit mismatch")
                else:
                    if response.headers.get_content_type() != "text/html":
                        raise ValueError("expected HTML")
                    page = response.read(2_000_000).decode("utf-8", errors="replace")
                    if "arrive bientôt" in page or not re.search(r"<h1\b", page, re.I):
                        raise ValueError("transition page or missing main heading")
                    contamination = brand_contamination(page)
                    if contamination:
                        raise ValueError(contamination)
        except HTTPError as err:
            return f"{url} HTTP {err.code}"
        except (OSError, ValueError) as err:
            return f"{url} {err}"
    return None


def main(sha):
    if not re.fullmatch(r"[0-9a-f]{40}", sha):
        raise SystemExit("Usage: python3 scripts/verify-public-release.py <40-character SHA>")
    with ThreadPoolExecutor(max_workers=2) as pool:
        results = list(pool.map(lambda host: check(host, sha), HOSTS))
    for host, error in zip(HOSTS, results):
        print(error or f"{host} OK {sha}")
    return int(any(results))


if __name__ == "__main__":
    sys.exit(main(sys.argv[1] if len(sys.argv) == 2 else ""))
