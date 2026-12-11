"""Read-only probes. CI uses loopback exclusively. Public requests require --live and a revision."""
import argparse
import json
import os
import re
import subprocess
from html import unescape
from http.client import HTTPConnection, HTTPSConnection, HTTPException
from xml.etree import ElementTree

HOST = "tacomontreal.ca"
PAGES = ("/menu", "/locations", "/about", "/support", "/faq", "/phone-order", "/contact")
BLOCKED = ("/order", "/checkout", "/account", "/gift-cards", "/offers", "/rewards")
ROUTES = ("/healthz", "/robots.txt", "/sitemap.xml", "/") + PAGES + BLOCKED


def check(path, kind, body, sha, host=HOST):
    if path == "/healthz":
        assert kind == "application/json"
        info = json.loads(body)
        assert info["status"] == "ok" and info["commit"] == sha, "revision or status mismatch"
        service = "pppmtl" if host == "pppmtl.com" else "tacomontreal"
        assert info["service"] == service, "wrong service"
    elif path == "/robots.txt":
        assert kind == "text/plain" and f"Sitemap: https://{HOST}/sitemap.xml" in body
    elif path == "/sitemap.xml":
        assert kind == "application/xml"
        links = [e.text for e in ElementTree.fromstring(body).iter("{http://www.sitemaps.org/schemas/sitemap/0.9}loc")]
        assert sorted(links) == sorted(f"https://{HOST}{p}" for p in ("/",) + PAGES[:-1])
    else:
        assert kind == "text/html"
        heading = re.search(r"<h1\b[^>]*>(.*?)</h1>", body, re.I | re.S)
        assert heading and "Taco Montréal" in unescape(heading[1]), "missing Taco heading"
        assert "Notre nouveau site arrive bientôt" not in body, "holding page"


def verify(sha, live=False):
    if not __debug__ or not re.fullmatch(r"[a-f0-9]{40}", sha):
        raise ValueError("Use Python without -O and supply the full expected commit")
    failed = []
    probes = [(HOST, path) for path in ROUTES]
    if not live:
        probes += [("www.tacomontreal.ca", "/healthz"), ("pppmtl.com", "/healthz")]
    for host, path in probes:
        conn = HTTPSConnection(HOST, timeout=12) if live else HTTPConnection("127.0.0.1", 4173, timeout=12)
        try:
            conn.request("GET", path, headers={"Host": host, "Cache-Control": "no-cache"})
            response = conn.getresponse()
            assert response.status == 200, f"HTTP {response.status}"
            check(path, response.headers.get_content_type(), response.read().decode(), sha, host)
            print(f"PASS {'LIVE' if live else 'local'} {host}{path}")
        except (AssertionError, HTTPException, OSError, ValueError, KeyError, TypeError, ElementTree.ParseError) as exc:
            print(f"FAIL {host}{path} {type(exc).__name__} {exc}")
            failed.append(path)
        finally:
            conn.close()
    if failed:
        raise RuntimeError(f"{len(failed)} of {len(probes)} route checks failed")


def revision():
    return (os.environ.get("SOURCE_COMMIT") or os.environ.get("GITHUB_SHA")
            or subprocess.check_output(["git", "rev-parse", "HEAD"], text=True).strip())


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--live", action="store_true")
    parser.add_argument("--commit")
    args = parser.parse_args()
    if args.live and not args.commit:
        parser.error("--live requires --commit")
    verify(args.commit or revision(), live=args.live)
