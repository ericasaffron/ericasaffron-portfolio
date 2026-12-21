# Japanese style guide: ericasaffron.com

Decide these before the MTPE pass, then give the guide to the MT engine as instructions (DeepL glossary/formality setting, or an LLM prompt) so the raw output starts closer to the target.

## Audience and purpose

- **Readers:** Japanese-speaking recruiters, hiring managers and design teams (games, UX).
- **Goal:** the site should read as if written in Japanese, not as a translation. Adapt where English portfolio conventions don't carry over.

## Decisions to make

| Topic | Options | Decision |
|---|---|---|
| Register | です/ます (polite, standard for portfolios) or だ/である (plain, used in some case-study writing) | です/ます |
| First person | 私, わたし, or avoid the pronoun (common in Japanese) | Leave it out where possible; 私 when needed |
| Your name | Latin letters, katakana, or both | 和久井えりか (Japanese name used on all /ja/ pages) |
| Job title | Katakana (UXデザイナー) or a Japanese compound | UXデザイナー/リサーチャー |
| Loanword long vowels | Keep the final ー (ユーザー, インターフェース) or drop it (ユーザ) | Current standard (JIS/Microsoft): keep |
| Katakana compounds | Separate with ・ (ユーザー・リサーチ), a space, or nothing (ユーザーリサーチ) | No separator (ユーザーリサーチ); ・ only in proper names (キングス・クロス駅) |
| Punctuation | 、。 (standard) or ，． | 、。 |
| Brackets and quotes | 「」 for quotes and titles, 『』 for works | 「」 and 『』 as described |
| Numbers | Half-width digits (2026年), full-width only in vertical text | Half-width digits |
| Latin text inside Japanese | A space between Japanese and Latin (UX デザイン) or no space (UXデザイン) | No space (UXデザイン) |
| Project titles | Translate, transliterate, or keep English with a Japanese subtitle | Keep English, add a Japanese subtitle |
| Calls to action | Arrows (→ ↗) kept or dropped; verb form for buttons (見る, 詳しく見る) | Keep arrows; 詳しく見る |
| Emphasis | No italics in Japanese: the site CSS shows `<em>` as bold on /ja/ pages | Bold (handled by CSS, nothing to do in translation) |

## Content that needs locale-specific handling

- **Medium articles:** stay in English. Consider adding a short note on the Japanese blog page ("記事は英語で書かれています").
- **CV download:** links to an English CV. Translate it, or label the link (英語).
- **Contact form:** the "reply within 12 hours" promise and the hCaptcha checkbox wording (hCaptcha shows its own Japanese text based on the visitor's browser).
- **Calendly link:** the scheduling page is in English and uses UK time. Say so, or mention time zones.
- **Degree and course codes** (INM391, MSc HCID): keep the codes; gloss the degree on first use.
- **Images with English text:** see the inventory in [README.md](README.md#images-with-text).
