#!/usr/bin/env python3
"""Keep the PWA (installable, offline) setup in step with the files in public/.

Run from the repository root after adding or changing any page, quiz bank or image:

    python3 tools/pwa_sync.py

It does two things:
  1. Puts the PWA head block (manifest, theme colour, iOS home-screen tags, pwa.js) into every
     HTML page under public/, right after the viewport tag. Pages that already have it are refreshed.
  2. Rewrites the precache list and VERSION in public/sw.js, so the service worker saves every page,
     script and image for offline use and installed apps pick up the new content.
"""
import hashlib
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
SW = PUBLIC / "sw.js"

HEAD = """<!-- pwa:start -->
<link rel="manifest" href="/manifest.webmanifest">
<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0f1211" media="(prefers-color-scheme: dark)">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="NCA-AIIO">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<link rel="apple-touch-icon" href="/icons/apple-touch-icon.png">
<link rel="icon" type="image/png" sizes="32x32" href="/icons/favicon-32.png">
<script src="/pwa.js" defer></script>
<!-- pwa:end -->"""

BLOCK_RE = re.compile(r"<!-- pwa:start -->.*?<!-- pwa:end -->\n?", re.S)
VIEWPORT_RE = re.compile(r'(<meta name="viewport"[^>]*>\n?)')
SKIP = {"sw.js"}  # never precache the worker itself
ASSET_EXT = {".html", ".js", ".css", ".png", ".jpg", ".jpeg", ".webp", ".svg", ".gif", ".webmanifest", ".json", ".woff2"}


def inject(page: pathlib.Path) -> bool:
    text = page.read_text(encoding="utf-8")
    new = BLOCK_RE.sub("", text)
    m = VIEWPORT_RE.search(new)
    if m:
        sep = "" if m.group(1).endswith("\n") else "\n"
        new = new[:m.end()] + sep + HEAD + "\n" + new[m.end():]
    else:
        new = new.replace("</head>", HEAD + "\n</head>", 1)
    if new != text:
        page.write_text(new, encoding="utf-8")
        return True
    return False


def url_for(path: pathlib.Path) -> str:
    rel = "/" + path.relative_to(PUBLIC).as_posix()
    # Cloudflare redirects /x.html to /x and /index.html to /: cache the address it really serves.
    if rel.endswith("/index.html"):
        return rel[: -len("index.html")]
    if rel.endswith(".html"):
        return rel[: -len(".html")]
    return rel


def main() -> None:
    pages = sorted(PUBLIC.rglob("*.html"))
    changed = [p for p in pages if inject(p)]

    files = sorted(
        p for p in PUBLIC.rglob("*")
        if p.is_file() and p.name not in SKIP and p.suffix.lower() in ASSET_EXT
    )
    digest = hashlib.sha256()
    for p in files:
        digest.update(p.relative_to(PUBLIC).as_posix().encode())
        digest.update(p.read_bytes())
    version = digest.hexdigest()[:12]
    urls = sorted({url_for(p) for p in files}, key=lambda u: (u != "/", u))

    block = "// <precache>\nconst VERSION = '%s';\nconst PRECACHE = [\n%s\n];\n// </precache>" % (
        version, ",\n".join("  '%s'" % u for u in urls))
    sw = SW.read_text(encoding="utf-8")
    sw_new = re.sub(r"// <precache>.*?// </precache>", lambda _: block, sw, flags=re.S)
    if sw_new != sw:
        SW.write_text(sw_new, encoding="utf-8")

    print(f"PWA head block: {len(changed)} of {len(pages)} pages updated")
    print(f"Service worker: version {version}, {len(urls)} files precached")


if __name__ == "__main__":
    main()
