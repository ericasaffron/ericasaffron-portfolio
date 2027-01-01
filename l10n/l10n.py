"""Localisation pipeline for the portfolio site.

  python l10n/l10n.py extract          # source HTML -> templates/*.pot -> ja/*.po (keeps existing translations)
  python l10n/l10n.py build            # ja/*.po + source HTML -> /ja/*.html
  python l10n/l10n.py stats            # word counts and progress per file
  python l10n/l10n.py pseudo           # pseudo-localise and build /qps/ to test layout and find hard-coded strings

Built on Translate Toolkit (pip install translate-toolkit). PO files open in any CAT tool:
OmegaT, Phrase, Smartcat, Poedit, Lokalise, Crowdin.
"""

import os
from html import escape as html_escape, unescape as html_unescape
import re
import sys
from pathlib import Path

from translate.storage.html import htmlfile

# Translate Toolkit doesn't extract these attributes by default. Without them, screen-reader
# labels and form placeholders would stay in English on the translated site.
for attr in ("aria-label", "placeholder", "data-label-close"):
    if attr not in htmlfile.TRANSLATABLE_ATTRIBUTES:
        htmlfile.TRANSLATABLE_ATTRIBUTES.append(attr)

from translate.convert import html2po, po2html, pot2po  # noqa: E402
from translate.storage import po as postore  # noqa: E402
from translate.tools import pocount  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
L10N = ROOT / "l10n"
PAGES = sorted(p.name for p in ROOT.glob("*.html"))
LOCALE = "ja"


def run(module, *args):
    try:
        module.main([str(a) for a in args])
    except SystemExit as e:
        if e.code:
            sys.exit(f"{module.__name__} failed on {args}")


def drop_ignored(page, pot):
    """Remove strings that come from elements marked data-translate-ignore.

    Translate Toolkit skips these on its own, but not when the element is
    inside a <div> or <section> (as in the post-editing comparison table),
    so the extracted file is filtered here as well.
    """
    html = (ROOT / page).read_text(encoding="utf-8")
    ignored = set()
    for m in re.finditer(r"<(\w+)\b[^>]*\bdata-translate-ignore\b[^>]*>(.*?)</\1>", html, re.S):
        line = html.count("\n", 0, m.start()) + 1
        ignored.add((line, " ".join(m.group(2).split())))
    if not ignored:
        return
    store = postore.pofile.parsefile(str(pot))
    keep = []
    for unit in store.units:
        lines = {int(loc.rsplit(":", 1)[1].split("-")[0]) for loc in unit.getlocations() if ":" in loc}
        text = " ".join(unit.source.split())
        # The converter records the position where the previous element ended,
        # which can be a line or two before, so allow for that.
        if any((line + d, text) in ignored for line in lines for d in (0, 1, 2)):
            continue
        keep.append(unit)
    store.units = keep
    store.savefile(str(pot))


def extract():
    tpl_dir = L10N / "templates"
    po_dir = L10N / LOCALE
    tpl_dir.mkdir(exist_ok=True)
    po_dir.mkdir(exist_ok=True)
    for page in PAGES:
        stem = page[:-5]
        pot = tpl_dir / f"{stem}.pot"
        po = po_dir / f"{stem}.po"
        pot.unlink(missing_ok=True)
        # Relative input path keeps source references short and the same on every machine.
        # --keepcomments carries data-translate-comment notes through to the translator.
        run(html2po, "--pot", "--keepcomments", "--progress=none", page, pot)
        if not pot.exists():
            sys.exit(f"Could not parse {page}: fix the HTML error reported above, then run extract again.")
        drop_ignored(page, pot)
        args = ["--progress=none", pot, po]
        if po.exists():
            # Merge: keeps existing translations, marks changed source as fuzzy, adds new strings.
            tmp = po.with_name(f"{stem}.old.po")
            po.replace(tmp)
            args += ["-t", tmp]
            run(pot2po, *args)
            tmp.unlink()
        else:
            run(pot2po, *args)
        store = postore.pofile.parsefile(str(po))
        store.updateheader(add=True, Language=LOCALE, Project_Id_Version="ericasaffron.com")
        store.savefile(str(po))
    print(f"Extracted {len(PAGES)} pages -> l10n/templates/*.pot, l10n/{LOCALE}/*.po")


def localise_paths(html, page, locale):
    """Fix up a translated page that lives one folder down (/ja/)."""
    html = re.sub(r'<html lang="[^"]*"', f'<html lang="{locale}"', html, count=1)
    # Shared assets live at the site root.
    html = re.sub(r'((?:href|src)=")((?:css|images|js)/)', r"\1../\2", html)
    html = re.sub(r"(url\(['\"]?)(images/)", r"\1../\2", html)
    # Canonical and og:url name this page's own /ja/ address, and the link preview
    # (Open Graph) reuses the translated <title> and meta description.
    html = re.sub(
        r'(<link rel="canonical" href="|<meta property="og:url" content=")https://ericasaffron\.com/',
        r"\1https://ericasaffron.com/ja/",
        html,
    )
    html = html.replace('property="og:locale" content="en_GB"', 'property="og:locale" content="ja_JP"')
    html = html.replace('property="og:locale:alternate" content="ja_JP"', 'property="og:locale:alternate" content="en_GB"')
    title = re.search(r"<title>(.*?)</title>", html, re.S)
    desc = re.search(r'<meta name="description" content="([^"]*)"', html)
    if title:
        t = html_escape(html_unescape(title.group(1)), quote=True)
        html = re.sub(r'(<meta property="og:title" content=")[^"]*"', lambda m: m.group(1) + t + '"', html)
    if desc:
        html = re.sub(r'(<meta property="og:description" content=")[^"]*"', lambda m: m.group(1) + desc.group(1) + '"', html)
    # The language switcher points back to the English page.
    html = re.sub(
        r'<a class="lang-switch"[^>]*>.*?</a>',
        f'<a class="lang-switch" href="../{page}" hreflang="en" lang="en">English</a>',
        html,
        flags=re.S,
    )
    # hCaptcha otherwise follows the visitor's browser language, so a Japanese
    # page viewed in an English browser would show "I am human".
    if locale != "qps-ploc":
        html = html.replace("js.hcaptcha.com/1/api.js\"", f"js.hcaptcha.com/1/api.js?hl={locale}\"")
    return html


def build(po_dir=None, out_dir=None, locale=LOCALE):
    po_dir = po_dir or L10N / LOCALE
    out_dir = out_dir or ROOT / LOCALE
    out_dir.mkdir(exist_ok=True)
    for page in PAGES:
        po = po_dir / f"{page[:-5]}.po"
        if not po.exists():
            sys.exit(f"Missing {po}. Run extract first.")
        out = out_dir / page
        # Untranslated strings fall back to English, so a partial build never has holes.
        run(po2html, "--progress=none", "-t", ROOT / page, po, out)
        out.write_text(localise_paths(out.read_text(encoding="utf-8"), page, locale), encoding="utf-8")
    print(f"Built {len(PAGES)} pages -> {out_dir.relative_to(ROOT)}/")


def stats():
    run(pocount, "--short-words", *sorted((L10N / LOCALE).glob("*.po")))


ACCENTS = str.maketrans(
    "AaCcEeIiNnOoSsUuYyZz",
    "ÅåÇçÉéÎîÑñÖöŠšÛûÝýŽž",
)


def pseudo_text(text):
    """Accent letters outside tags, {placeholders} and &entities;, then bracket the result.
    Brackets show truncation; the CJK suffix tests Japanese fonts and line height."""
    parts = re.split(r"(<[^>]+>|\{[^}]*\}|&\w+;)", text)
    return "［" + "".join(p if i % 2 else p.translate(ACCENTS) for i, p in enumerate(parts)) + " 日本語］"


def pseudo():
    """Pseudo-localisation: build /qps/ with every translatable string marked.
    Anything still in plain English there is hard-coded and won't get translated."""
    pdir = L10N / "pseudo"
    pdir.mkdir(exist_ok=True)
    for pot in sorted((L10N / "templates").glob("*.pot")):
        store = postore.pofile.parsefile(str(pot))
        for unit in store.units:
            if unit.isheader() or not unit.source:
                continue
            unit.target = "qps-ploc" if unit.source == "en" else pseudo_text(unit.source)
        store.savefile(str(pdir / f"{pot.stem}.po"))
    build(pdir, ROOT / "qps", locale="qps-ploc")


if __name__ == "__main__":
    commands = {"extract": extract, "build": build, "stats": stats, "pseudo": pseudo}
    if len(sys.argv) != 2 or sys.argv[1] not in commands:
        sys.exit(__doc__)
    os.chdir(ROOT)
    commands[sys.argv[1]]()
