"""Rebuild llms-full.txt from the visible text of every page. Run after content changes: python3 tools/build_llms_full.py ."""
import html, re, sys
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(sys.argv[1])
SITE = "https://www.edubate.in"
PAGES = ["index.html", "features/index.html", "pricing/index.html", "solutions/schools/index.html", "solutions/colleges/index.html",
         "solutions/coaching/index.html", "solutions/incubators/index.html", "solutions/general/index.html", "about/index.html",
         "contact/index.html", "privacy/index.html", "terms/index.html"]
SKIP_TAGS = {"script", "style", "form", "button", "svg", "video", "iframe", "noscript", "select", "label", "input", "textarea"}
VOID = {"img", "input", "br", "hr", "meta", "link", "source", "area", "col", "embed", "param", "track", "wbr"}


class MD(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.out, self.buf, self.skip, self.stack = [], "", 0, []
        self.table, self.row, self.cell = None, None, None
        self.list_depth = 0

    def flush(self, prefix=""):
        t = re.sub(r"\s+", " ", self.buf).strip()
        self.buf = ""
        if t:
            self.out.append(prefix + t)

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag in VOID:
            if tag == "br": self.buf += " "
            if tag == "img" and not self.skip and a.get("alt") and "brand-logo" not in (a.get("class") or ""):
                self.flush(); self.out.append(f"[Image: {a['alt']}]")
            return
        cls = a.get("class", "") or ""
        hidden = (a.get("aria-hidden") == "true" or "sr-only" in cls.split() or "hidden" in cls.split()
                  or (a.get("id") or "").startswith(("edubate-sandbox", "sandbox")) or "modal" in cls.split()
                  or a.get("data-sandbox") is not None or "marquee" in cls)
        self.stack.append((tag, hidden or tag in SKIP_TAGS))
        if hidden or tag in SKIP_TAGS:
            self.skip += 1
            return
        if self.skip: return
        if tag in ("h1", "h2", "h3", "h4", "p", "li", "summary", "dt", "dd", "figcaption", "address", "blockquote", "div", "section", "details"):
            if self.cell is None: self.flush()
        if tag in ("ul", "ol"): self.list_depth += 1
        if tag == "table": self.table = []
        if tag == "tr": self.row = []
        if tag in ("td", "th"): self.cell = ""
        if tag == "a" and self.cell is None:
            href = a.get("href", "")
            self.link = href
            self.linkstart = len(self.buf)
        else:
            self.link = getattr(self, "link", None) if tag != "a" else None

    def handle_endtag(self, tag):
        if tag in VOID: return
        while self.stack:
            t, skipped = self.stack.pop()
            if skipped: self.skip -= 1
            if t == tag: break
        if self.skip: return
        if tag == "a":
            if self.cell is not None: self.cell += " "
            else: self.buf += " "
        if tag in ("td", "th") and self.row is not None and self.cell is not None:
            self.row.append(re.sub(r"\s+", " ", self.cell).strip().replace("|", "/")); self.cell = None
        elif tag == "tr" and self.table is not None and self.row is not None:
            if any(self.row): self.table.append(self.row)
            self.row = None
        elif tag == "table" and self.table is not None:
            self.flush()
            rows = self.table; self.table = None
            if rows:
                w = max(len(r) for r in rows)
                rows = [r + [""] * (w - len(r)) for r in rows]
                lines = ["| " + " | ".join(rows[0]) + " |", "|" + "---|" * w] + ["| " + " | ".join(r) + " |" for r in rows[1:]]
                self.out.append("\n".join(lines))
        elif tag in ("h1", "h2", "h3", "h4"):
            self.flush({"h1": "## ", "h2": "### ", "h3": "#### ", "h4": "##### "}[tag])
        elif tag == "li":
            self.flush("- ")
        elif tag == "summary":
            self.flush("**Q:** ")
        elif tag in ("ul", "ol"):
            self.list_depth -= 1
        elif tag in ("p", "dt", "dd", "figcaption", "address", "blockquote", "div", "section", "details"):
            self.flush()

    def handle_data(self, d):
        if self.skip: return
        if self.cell is not None:
            self.cell += d
        else:
            self.buf += d


CTAS = {"Book a demo", "Book a Demo", "All features →", "Talk to sales", "Start 14-day free trial", "Book a tailored walkthrough",
        "Contact us", "See full comparison →", "← All organizations", "Get Directions →"}


def page_md(path):
    s = (ROOT / path).read_text()
    title = html.unescape(re.search(r"<title>(.*?)</title>", s, re.S).group(1))
    desc = html.unescape(re.search(r'name="description" content="([^"]*)"', s).group(1))
    main = s[s.index("<main"):s.index("</main>") + 7]
    p = MD(); p.feed(main); p.flush()
    lines = [l for l in p.out if l != "youracademy.edubate.in" and l not in CTAS]
    joined = []
    for l in lines:
        if joined and re.fullmatch(r"[\d,.%₹+]+", l) and not joined[-1].startswith(("#", "|", "-", "[")):
            joined[-1] = f"{joined[-1]}: {l}"
        else:
            joined.append(l)
    body, prev = [], None
    for line in joined:
        line = line.replace(" +", "") if line.startswith("**Q:**") else line
        if path == "about/index.html" and line.startswith("[Image: ") and "Edubate" not in line:
            line = "- " + line[8:-1]  # partner logos -> plain list of partner names
        if line != prev and not re.fullmatch(r"[-·|\s→←✓]*", line):
            body.append(line)
        prev = line
    url = f"{SITE}/" + path[:-len("index.html")]
    return f"# {title}\n\nURL: {url}\n\n> {desc}\n\n" + "\n\n".join(body)


header = """# Edubate — full site content

> The complete text of www.edubate.in in Markdown, for AI assistants and search tools. Edubate is a white-labeled SaaS learning platform (LMS) for schools, colleges and universities, coaching institutes, incubators and franchise networks, and corporate training teams. Edubate is an initiative of SNN Eduworld Pvt. Ltd., C-26, C Block, Sector 59, Noida, Uttar Pradesh 201309, India. Contact: hello@edubate.in, +91 93197 06153, +91 93184 97057.

A shorter map of the site is at https://www.edubate.in/llms.txt. Prices are in INR and exclude 18% GST.
"""
parts = [header] + [page_md(p) for p in PAGES]
(ROOT / "llms-full.txt").write_text("\n\n---\n\n".join(parts).rstrip() + "\n")
print("written", len("\n".join(parts)), "chars")
