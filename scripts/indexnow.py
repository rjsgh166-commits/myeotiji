"""Compare the published sitemap and page content with the last successful submission."""
import concurrent.futures
import hashlib
import json
from html.parser import HTMLParser
from pathlib import Path
import time
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET

SITE = "https://myeotiji.kr"
KEY = "c059ef9e4ef04cf7bc6bb2c2ad4391f9"
STATE = Path(".indexnow/pages.json")


def request(url, payload=None):
    body = json.dumps(payload).encode() if payload is not None else None
    headers = {"User-Agent": "Myeotiji-IndexNow/1.0"}
    if body is not None:
        headers["Content-Type"] = "application/json"
    for attempt in range(4):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, body, headers), timeout=30) as response:
                return response.status, response.read()
        except urllib.error.HTTPError as error:
            if error.code < 500 and error.code != 429:
                raise
            if attempt == 3:
                raise
        except OSError:
            if attempt == 3:
                raise
        time.sleep(2 ** (attempt + 1))


class Content(HTMLParser):
    def __init__(self):
        super().__init__()
        self.parts = []
        self.skip = False

    def handle_starttag(self, tag, attrs):
        values = dict(attrs)
        if tag == "script" and values.get("type") == "application/ld+json":
            self.parts.append("structured data")
        elif tag in ("script", "style"):
            self.skip = True
        elif tag == "meta":
            self.parts.extend([values.get("name", ""), values.get("content", "")])
        elif tag in ("a", "link"):
            self.parts.append(values.get("href", "") if tag == "a" or values.get("rel") in ("canonical", "alternate") else "")
        elif tag == "img":
            self.parts.extend([values.get("src", ""), values.get("alt", "")])

    def handle_endtag(self, tag):
        if tag in ("script", "style"):
            self.skip = False

    def handle_data(self, value):
        if not self.skip and value.strip():
            self.parts.append(" ".join(value.split()))


def fingerprint(url):
    parser = Content()
    parser.feed(request(url)[1].decode())
    parser.close()
    return url, hashlib.sha256("\n".join(filter(None, parser.parts)).encode()).hexdigest()


def main():
    if request(f"{SITE}/{KEY}.txt")[1].decode().strip() != KEY:
        raise ValueError("Production key mismatch")
    sitemap = ET.fromstring(request(f"{SITE}/sitemap.xml")[1])
    urls = {SITE + "/" if node.text == SITE else node.text for node in sitemap.findall("{*}url/{*}loc")}
    if not urls or any(not url.startswith(SITE + "/") for url in urls):
        raise ValueError("Unexpected production sitemap")
    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
        current = dict(pool.map(fingerprint, sorted(urls)))
    if STATE.exists():
        previous = json.loads(STATE.read_text())
        changed = sorted(url for url in current.keys() | previous.keys() if current.get(url) != previous.get(url))
    else:
        # This privacy notice changed in the production deployment immediately before setup.
        changed = [SITE + "/zh-hans/privacy"] if SITE + "/zh-hans/privacy" in current else []
    for start in range(0, len(changed), 10000):
        batch = changed[start:start + 10000]
        status, _ = request("https://api.indexnow.org/indexnow", {
            "host": "myeotiji.kr", "key": KEY, "urlList": batch,
        })
        print(f"IndexNow HTTP {status} for {len(batch)} URLs", flush=True)
    STATE.parent.mkdir(exist_ok=True)
    STATE.write_text(json.dumps(current, sort_keys=True))
    print(f"Checked {len(current)} production pages; submitted {len(changed)}.")


if __name__ == "__main__":
    main()
