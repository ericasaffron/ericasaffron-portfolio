# Localisation: English → Japanese

The site is translated with a standard localisation workflow: the English HTML stays the single source, translatable text is extracted into PO files, translation happens in a CAT tool (machine translation plus human post-editing, MTPE), and the Japanese pages are generated from the source and the translations.

```
*.html ──extract──▶ templates/*.pot ──▶ ja/*.po ──CAT tool (MTPE)──▶ ja/*.po ──build──▶ /ja/*.html
 (source)            (what to translate)   (translations)                                   (published)
```

## Setup

```
pip install translate-toolkit
```

## Commands

Run from the site root.

| Command | What it does |
|---|---|
| `python l10n/l10n.py extract` | Extracts text from the English pages. Existing translations are kept; changed source strings are marked fuzzy for review. |
| `python l10n/l10n.py build` | Generates `/ja/*.html`. Untranslated strings fall back to English, so a partial build never has gaps. |
| `python l10n/l10n.py stats` | Word counts and progress per page. |
| `python l10n/l10n.py pseudo` | Builds `/qps/`, a pseudo-localised copy where every translatable string looks like `［Ŵöŕðš 日本語］`. Any plain English left there is hard-coded and would not be translated. Also tests Japanese fonts and text expansion. Don't publish `/qps/`. |

Run `extract` again whenever the English pages change, then translate the new or fuzzy strings.

## Translating in a CAT tool

The PO files in `ja/` work in any CAT tool. Load `glossary.tsv` as the termbase and follow `style-guide.md`.

- **OmegaT** (free): create a project with source language `en` and target `ja`. Copy `ja/*.po` into the project's `source/` folder and `glossary.tsv` into `glossary/`. Turn on a machine translation provider under Options → Machine Translation. When done, use Project → Create Translated Documents and copy `target/*.po` back to `ja/`.
- **Phrase / Smartcat** (free tiers): upload `ja/*.po`, import the glossary, use the built-in MT, then download the translated PO files into `ja/`.
- **Poedit:** open each PO file directly. Simplest, but without translation memory across files.

**Notes for translators** (the `#.` lines in the PO files) explain strings that need care, such as `{n}` placeholders that must be kept.

## Source changes made for localisation

The English pages were prepared before extraction (internationalisation):

- **Script text moved into HTML.** Contact form messages, the blog's "Read on Medium" label and the menu's open/close labels were hard-coded in JavaScript. They now live in hidden HTML elements or attributes so they are extracted with everything else.
- **Accessibility text made translatable.** Translate Toolkit doesn't extract `aria-label` or `placeholder` by default; `l10n.py` adds them. The homepage social links used `aria-label` on links whose visible text is inside a segment, where CAT tools lock it. They now use a visually hidden "(opens in new tab)" span instead.
- **"Skip to main content"** wrapped in a `<div>` so it becomes a segment.
- **Repeated content removed.** The homepage marquee repeated 7 terms 4 times. The terms are written once and a script repeats them.
- **Dates** on the blog follow the page language (21 Dec 2026 → 2026年12月21日).
- **Language switcher and `hreflang` tags** added to every page so the two versions link to each other and search engines pair them.
- **Japanese typography** in `css/style.css`: Japanese system font stack, strict line-breaking rules, extra line height, no negative letter-spacing on headings, and bold instead of italics for `<em>`.
- **HTML error fixed.** On `participatory-design.html` the hero's details table was never closed, so the rest of the page sat inside the hero. The extractor refused to parse the page until it was fixed.

## Images with text

Images can't be translated through the PO files. Check these and decide for each one: recreate it in Japanese, add a Japanese caption or alt text, or leave it as is.

| Image | Used on | Note |
|---|---|---|
| `helen-persona.jpg`, `john-persona.jpg` | Information architecture | Personas, probably text-heavy |
| `helen-journey.jpg`, `john-journey.jpg`, `helen-future-journey.jpg`, `john-future-journey.jpg` | Information architecture | Journey maps |
| `sitemap.jpg` | Information architecture | Sitemap labels |
| `domain-model.jpg` | Information architecture | `images/domain-model.svg` has the same diagram with 14 text elements that could be translated directly |
| `proposal-*.jpg`, `phase-*.jpg` | Magical Farm Workshop | Check for text |
| `user-journey.jpg` | Information architecture | Journey map |
| `wireframe-*.jpg` | Information architecture | Wireframe labels. The matching `wireframe-*.svg` files could be translated directly. |
| `kindness-box.jpg`, `cardboard-box.jpg` | Kindness Box | Check for text |

## Before publishing

- The English pages now link to `/ja/`. Until the translation is done, those pages are mostly English, so publish the switcher and `/ja/` together when the translation is ready.
- Don't publish `qps/` or `l10n/pseudo/`.
