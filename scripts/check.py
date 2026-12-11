"""Check the static site without starting a server."""
import json
import re
import subprocess
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
MANIFEST = json.loads((ROOT / ".openai/hosting.json").read_text(encoding="utf-8"))
DIST = ROOT / MANIFEST["static"]["directory"]

class Document(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.references = []
        self.images = []

    def handle_starttag(self, tag, attrs):
        properties = dict(attrs)
        identifier = properties.get("id")
        if identifier:
            assert identifier not in self.ids, f"Duplicate ID: {identifier}"
            self.ids.add(identifier)
        for name in ("href", "src"):
            if properties.get(name):
                self.references.append(properties[name])
        if properties.get("srcset"):
            self.references.extend(entry.split()[0] for entry in properties["srcset"].split(","))
        if tag == "img":
            self.images.append(properties)


def inspect(path):
    document = Document()
    document.feed(path.read_text(encoding="utf-8"))
    for image in document.images:
        assert image.get("alt"), f"Missing image description: {image.get('src')}"
        assert image.get("width") and image.get("height"), f"Missing image dimensions: {image.get('src')}"
    return document


pages = {path.name: inspect(path) for path in sorted(DIST.glob("*.html"))}
for page, document in pages.items():
    for address in document.references:
        url = urlsplit(address)
        if url.scheme or url.netloc:
            continue
        relative = unquote(url.path)
        target = (DIST / relative).resolve() if relative else DIST / page
        if target.is_dir():
            target = target / "index.html"
        assert target.is_relative_to(DIST.resolve()), f"Path leaves dist: {address}"
        assert target.is_file(), f"{page}: missing target {address}"
        if url.fragment and target.name in pages:
            assert unquote(url.fragment) in pages[target.name].ids, f"{page}: missing anchor {address}"

for relative in re.findall(r"url\((assets/[^)]+)\)", (DIST / "styles.css").read_text(encoding="utf-8")):
    assert (DIST / relative).is_file(), f"Missing CSS asset: {relative}"

for source in sorted(DIST.glob("*.js")):
    subprocess.run(["node", "--check", str(source)], check=True)

print(f"Checked {len(pages)} HTML pages, local links, images, CSS assets and JavaScript syntax.")
