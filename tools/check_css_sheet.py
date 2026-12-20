#!/usr/bin/env python3
"""Check that the buat pages use one stylesheet instead of carrying their own copies.

buat.css holds the rules all four pages agree on. A page links it and keeps a
style block only for what it uses alone, or for a rule it has drifted from the common one.

For every page that links the sheet:
  * it links site.css exactly once, at the right relative path;
  * no rule inside its style block repeats a rule the sheet carries;
  * no rule inside its style block styles a selector the sheet carries, which would mean
    the sheet's version is landing on something the page styles differently.

Run from the repository root: python3 tools/check_css_sheet.py
Exits 1 and lists every violation when the check fails.
"""

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SHEET = ROOT / "buat.css"

PAGES = {
    "index.html": "buat.css",
    "jvm/index.html": "../buat.css",
    "linux/index.html": "../buat.css",
    "python/index.html": "../buat.css",
}

STYLE_RE = re.compile(r"<style[^>]*>(.*?)</style>", re.S)


def rules(text):
    """One rule per line on this site, minified; an @media line counts as one rule."""
    text = re.sub(r"/\*.*?\*/", "", text, flags=re.S)
    return {line.strip() for line in text.split("\n") if line.strip()}


def selector(rule):
    if rule.startswith("@media"):
        return rule  # a media line is compared whole, not by the selector inside it
    return rule.split("{")[0].strip()


def page_rules(path):
    text = path.read_text(encoding="utf-8")
    return rules("".join(STYLE_RE.findall(text)))


def main():
    shared = rules(SHEET.read_text(encoding="utf-8"))
    shared_selectors = {selector(r) for r in shared}
    problems = []
    for name, href in PAGES.items():
        path = ROOT / name
        text = path.read_text(encoding="utf-8")
        if text.count('rel="stylesheet"') != 1 or f'href="{href}"' not in text:
            problems.append(f"{name}: must link {href} exactly once")
            continue
        for rule in sorted(page_rules(path)):
            if rule in shared:
                problems.append(f"{name}: repeats a rule the sheet carries: {rule[:80]}")
            elif selector(rule) in shared_selectors:
                problems.append(
                    f"{name}: styles {selector(rule)!r} differently from the sheet; "
                    "the sheet cannot carry a selector a page styles on its own"
                )
    if problems:
        print("css sheet check failed:", file=sys.stderr)
        for p in problems:
            print("  " + p, file=sys.stderr)
        print(
            "\nKeep a shared rule in site.css only. A page that needs different values for a "
            "selector the sheet carries keeps its rule page-local and the sheet drops that "
            "selector for everyone.",
            file=sys.stderr,
        )
        sys.exit(1)
    print(f"ok: {len(PAGES)} pages link {SHEET.name}, {len(shared)} shared rules, no copies")


if __name__ == "__main__":
    main()
