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
├── kindness-box.html              # Case study: The Kindness Box
├── information-architecture.html  # Case study: Information Architecture, Skincare Website
├── participatory-design.html      # Case study: The Magical Farm Workshop
├── skincare-app-localisation.html # Case study: Japanese Localisation, Skincare Routine App
├── website-localisation.html      # Case study: Japanese Localisation, This Website (draft, not linked yet)
├── favicon.ico, favicon.png       # Tab icon, made from the "es" logo
├── apple-touch-icon.png           # Home screen icon for iPhone and iPad
├── css/
│   └── style.css                  # All styles (shared across every page)
├── js/
│   └── nav.js                     # Mobile nav toggle
├── images/                        # All images used across the site
├── l10n/                          # Japanese localisation: script, translations, glossary, style guide
├── ja/                            # Generated Japanese pages (don't edit by hand)
└── README.md
```

## Case studies on the portfolio page

The `portfolio.html` grid currently shows, in order:

| Project | Tags | Filters | Links to |
|---|---|---|---|
| Pusheen's Place | UX Design, Playtesting | UI/UX, UX Research | livelystudio.com |
| FIFA Heroes | UI/UX | UI/UX | playfifaheroes.com |
| Warped Kart Racers for Apple Vision Pro | UI/UX, Mixed Reality | UI/UX, Interaction Design | livelystudio.com |
| Warped Kart Racers (iOS) | UI/UX, iOS | UI/UX, Interaction Design | electricsquare.com |
| Need for Speed Unbound | UI/UX, Vector Graphics | UI/UX | electricsquare.com |
| The Kindness Box | UX Research, Interaction Design, Prototyping | UX Research, Interaction Design | `kindness-box.html` |
| Information Architecture: Skincare Website | UX Research, Information Architecture | UX Research | `information-architecture.html` |
| Magical Farm Workshop | UX Research, Participatory Design | UX Research | `participatory-design.html` |
| Japanese Localisation: Skincare Routine App | Localisation, Japanese Translation | Localisation | `skincare-app-localisation.html` |
| Dr. Barker's | Graphic Design, Packaging | Graphic Design | ArtStation |
| World Cities | Graphic Design, Poster Design | Graphic Design | ArtStation |
| Totoro Poster | Graphic Design, Illustration | Graphic Design | ArtStation |

Cards can be filtered by category (All, UX Research, Interaction Design, UI/UX, Localisation, Graphic Design) using the filter bar at the top of the page. The homepage's Selected Works section shows a shorter selection, with Pusheen's Place first.

## Images

All images currently referenced by the site live in `images/`, including thumbnails for the project cards, the about page portrait, and the figures used inside each case study (domain model, sitemap, user journeys, wireframes, personas, and the Kindness Box prototype shots). Cards degrade gracefully, the coloured background shows if an image fails to load.

## Blog

`blog.html` fetches the Medium feed (`medium.com/feed/@ericasaffron`) client-side via the `rss2json` proxy and renders the latest 9 articles as cards (thumbnail, tags, title, date, excerpt), reusing the same card styles as the case studies grid. Shows a loading skeleton while fetching and falls back to a "read on Medium" link if the feed can't be reached. New Medium posts appear automatically — no rebuild needed.

## Contact form

The contact form on `contact.html` submits to Web3Forms and is protected with hCaptcha. It validates the subject and message fields before sending, and shows a 30-second cooldown after a successful submission. Configuration (access key and hCaptcha site key) lives directly in the page.

## Localisation

The site is being translated into Japanese on the `japanese-localisation` branch; the live site (`main`) is English only for now. Translations live in `l10n/ja/*.po`, are translated in OmegaT (machine translation plus post-editing, with `l10n/glossary.tsv` and `l10n/style-guide.md`), and the Japanese pages are generated into `ja/`. See [l10n/README.md](l10n/README.md) for the workflow.

## Customisation

- All design tokens (colours, fonts, spacing) are CSS variables at the top of `style.css`
- To change the accent colour, update `--black` / add a new variable
- Case study pages share the same CSS, add new ones by copying any existing case study HTML file
