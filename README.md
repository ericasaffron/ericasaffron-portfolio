# Erica Saffron, Portfolio

Personal portfolio website. Pure HTML + CSS + vanilla JS. No frameworks, no build tools, no dependencies.

## Structure

```
ericasaffron/
├── index.html                     # Home
├── portfolio.html                 # Case studies listing (filterable grid)
├── blog.html                      # Blog, pulls articles live from Medium
├── about.html                     # About
├── contact.html                   # Contact, Web3Forms + hCaptcha
├── warped-kart-racers.html        # Case study: Warped Kart Racers for Apple Vision Pro
├── kindness-box.html              # Case study: The Kindness Box
├── information-architecture.html  # Case study: Skincare Website Architecture
├── participatory-design.html      # Case study: The Magical Farm Workshop
├── skincare-app-localisation.html # Case study: Skincare Routine App Localisation
├── website-localisation.html      # Case study: Portfolio Website Localisation
├── favicon.ico, favicon.png       # Tab icon, made from the "es" logo
├── apple-touch-icon.png           # Home screen icon for iPhone and iPad
├── sitemap.xml, robots.txt        # For search engines (English and Japanese pages)
├── css/
│   └── style.css                  # All styles (shared across every page)
├── js/
│   ├── nav.js                     # Navigation menu
│   ├── effects.js                 # Homepage animations (off when reduced motion is on)
│   └── to-top.js                  # Back-to-top button
├── images/                        # All images used across the site (og/ holds link-preview images)
├── l10n/                          # Japanese localisation: script, translations, glossary, style guide
├── ja/                            # The Japanese site, generated from l10n/ (don't edit by hand)
└── README.md
```

## Images

All images currently referenced by the site live in `images/`, including thumbnails for the project cards, the about page portrait, and the figures used inside each case study (domain model, sitemap, user journeys, wireframes, personas, and the Kindness Box prototype shots). Cards degrade gracefully, the coloured background shows if an image fails to load.

## Blog

`blog.html` fetches the Medium feed (`medium.com/feed/@ericasaffron`) client-side via the `rss2json` proxy and renders the latest 9 articles as cards (thumbnail, tags, title, date, excerpt), reusing the same card styles as the case studies grid. Shows a loading skeleton while fetching and falls back to a "read on Medium" link if the feed can't be reached. New Medium posts appear automatically — no rebuild needed.

## Contact form

The contact form on `contact.html` submits to Web3Forms and is protected with hCaptcha. It validates the subject and message fields before sending, and shows a 30-second cooldown after a successful submission. Configuration (access key and hCaptcha site key) lives directly in the page.

## Localisation

The site is available in English and Japanese. The English pages are the source; their text is extracted into `l10n/ja/*.po`, translated in OmegaT (machine translation plus post-editing, with `l10n/glossary.tsv` and `l10n/style-guide.md`), and the Japanese pages are generated into `ja/` and served at `/ja/`. See [l10n/README.md](l10n/README.md) for the workflow.

## Customisation

- All design tokens (colours, fonts, spacing) are CSS variables at the top of `style.css`
- To change the accent colour, update `--black` / add a new variable
- Case study pages share the same CSS, add new ones by copying any existing case study HTML file
