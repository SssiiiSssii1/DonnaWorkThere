# سوء العمل — Egypt Tech Companies Intelligence Platform

A static, Arabic-first (RTL) dashboard that summarises what people say about
tech employers in Egypt. It turns posts and comments from one private Facebook
group into aggregate, anonymised numbers: which companies are mentioned, how
often, which topics come up in interviews and hiring, and how much of the
conversation is about the economy.

The site publishes **mentions, not verdicts**. There is no score, no ranking and
no sentiment for any company, because the data does not support one yet. Where
the data is too thin to say anything, the page says so in plain language.

- **Live page:** a single landing page (Arabic UI, RTL)
- **Stack:** plain HTML, CSS and JavaScript. No framework, no build step, no backend, no tracking.
- **Source:** [index.html](index.html), [styles.css](styles.css), [data.js](data.js), [app.js](app.js)

---

## What the page does

| Feature | Behaviour |
| --- | --- |
| Company search | Arabic or English, with a suggestion list. Hamza forms, ta marbuta, diacritics and spacing are normalised, so `أمازون` = `امازون` and `باي موب` = `بايموب`. Aliases cover the spellings people actually type. Focus shows six starting companies; typing searches all 89. |
| Keyboard support | The search is a `combobox`/`listbox`: arrows move through suggestions, Enter selects, Escape closes or clears, Home/End jump. |
| Company report | Mention counts in posts and comments, a confidence badge, and an explicit statement that there is no direction, comparison, ranking or score. |
| Weak-data handling | Companies under 5 mentions show the mention count only, with a "بيانات ضعيفة — مش كفاية لحكم" badge. No comment breakdown, no dimensions, no recency. |
| Comparison | An on-demand descriptive side-by-side table of mentions and comments for two companies, below the report. Nothing is rendered until «قارن» is pressed. No winner, no quality judgement. |
| Economic trend | Share of posts that touch the economy, quarter by quarter. Quarters with fewer than 100 posts are hatched and marked as thin, not drawn as a trend. |
| Topic charts | Post topics, interview stages and roles, each with its sample size and percentage base. |
| Salaries | Verification grades only. No median or range for any company or role, because no slice reaches the 5-figure threshold. |
| Methodology and policy | Full disclosure of source, sample, classifier accuracy and limits, plus a publication policy covering right of reply, correction and deletion. |
| Navigation | Sticky section nav with scrollspy, a skip link, reduced-motion and forced-colors support. |

The design is deliberately light: warm paper, serif Arabic headlines, one deep
green accent, and semantic amber/red/blue only when paired with text. **There is
no dark theme**; the light editorial look is a product decision.

### Page order

The page leads with the only action that produces a new view, then explains the
numbers, then lists the companies:

| Order | Anchor | Content |
| --- | --- | --- |
| 1 | `#company-search` | Search, quick-pick chips and the company report (`#report`). |
| 2 | `#compare` | On-demand two-company comparison; empty until the reader asks for it. |
| 3 | — | How to read the numbers and the publication thresholds. |
| 4 | `#econ` | Economy mentions per quarter. |
| 5 | `#market` | Post topics, interview stages and roles. |
| 6 | `#companies-sec` | All 89 mentioned companies: 7 featured cards, then 82 compact weak-data cards. |
| 7 | `#method` | Methodology, validation and limits. |
| 8 | `#policy` | Publication policy: reply, correction and deletion. |

The sticky nav links to 1 and 4–7; `#compare` is reached from the search block.

---

## Data and methodology

### Source and sample

- **Source:** the private Facebook group `Don't work there (Tech ONLY)`, roughly 38,000 members, created in February 2025. It is the only source; nothing is added from outside the group.
- **Sample:** 621 unique posts, all classified, and 1,967 comments from 520 posts, collected between 8 February 2025 and 15 December 2026.
- **Collection is complete and closed.** The final two crawl checks (15 Dec 19:16 and 16 Dec 01:16 Cairo time) found no new posts, no pending comment fetches and no search units.

`DATA.md` is the full audit trail behind these numbers: every collection run,
the reconciliation between sample versions, per-quarter tables and the complete
classification-validation figures. When this README and `DATA.md` disagree,
`DATA.md` wins.

The sample is **non-probability**: people post when they choose to, the group's
name attracts negative stories, and most posts are questions. There is no margin
of error, because quoting one for this kind of sample would be misleading.
Confidence badges are based on sample size instead.

### How classification works

Posts and comments are classified with Arabic and English keyword rules for
topics, post type, roles, economy mentions, salaries and company mentions. The
rules were measured against a blind manual coding of 200 posts:

| Dimension | Quality | What it means here |
| --- | --- | --- |
| Roles | F1 **0.82** | The strongest signal on the page. |
| Sentiment | accuracy **66.5%**, positive precision **0.07**, negative recall **0.15** | Not publishable per company, so sentiment is not shown anywhere. |
| Topics | F1 **0.58** | Approximate counts and ordering. Small gaps are not meaningful. |
| Economy | F1 **0.53** | Signal, not measurement. |
| Post type | accuracy **49.5%** | Type shares (questions, experiences) are not a reliable measure. |
| Company detection | precision **0.67**, recall **0.94** inside the dictionary | Mention counts are approximate; companies outside the dictionary can be missed. |
| Salaries | precision **0.47** | Even the number of detected salary figures is approximate. |

### Publication thresholds

Numbers are only published when the sample can carry them:

| Threshold | Requirement |
| --- | --- |
| General direction | 10 confirmed independent experiences |
| Fair comparison | 30 confirmed independent experiences per company |
| Ranking or score | 50 confirmed independent experiences |
| Salary range | 5 figures attributed to the same slice |

Because confirmed independent experiences are not yet computed for any company,
**no company has a direction, comparison, ranking, score or salary range today**.
Any future score would be regularised (Bayesian shrinkage, prior weight 10
towards the group average) so a small sample cannot produce an extreme result.

Independence is approximated by "distinct posts", because authors are unknown.
A company mentioned 4+ times in a single week is treated as a possible campaign
and excluded from any direction.

---

## Privacy and publication policy

- Only **aggregate, anonymised numbers** are published: counts, shares and topics. No post or comment text is reproduced, no names, and nothing that identifies a person.
- Company names and mention counts are shown for all 89 mentioned companies. Companies below 5 mentions carry a weak-data badge and no score.
- Any other slice with fewer than 5 posts is suppressed.
- Every company mentioned, and every post author, has the right of reply, correction and deletion. Requests go through the group's administration and are reflected in the next dated update.
- Group-administration permission is **not** treated as a substitute for each author's consent, which is why the site never republishes anyone's words.

The full policy is on the page in the `#policy` section.

---

## Project structure

```
.
├── index.html     Markup and Arabic copy. No inline CSS, no inline scripts.
├── styles.css     All styling. Layered, light-only editorial design.
├── data.js        The dataset: companies, Arabic names, aliases, quarters, charts.
├── app.js         Search, report, comparison, charts and scrollspy.
├── tests/
│   └── smoke.mjs  Headless browser smoke test (desktop + mobile).
├── DATA.md        Full data audit: collection runs, reconciliation, accuracy.
├── package.json   Dev-only tooling (smoke test). Nothing at runtime.
└── README.md
```

There is no bundler and no dependency at runtime. `data.js` and `app.js` are
plain scripts loaded at the end of `<body>`, in that order.

### Where to change what

| Change | File |
| --- | --- |
| Arabic copy, sections, thresholds wording | `index.html` |
| Colours, spacing, layout, breakpoints | `styles.css` |
| Company counts, notes, quarters, chart numbers | `data.js` |
| Search, rendering, comparison behaviour | `app.js` |

`data.js` is intentionally DOM-free: it only assigns `window.APP_DATA`. Keep it
that way so data updates cannot break the page logic.

### Style conventions

- No inline `style` attributes. Dynamic chart sizes are the only exception, and they are set from `app.js`.
- Reusable component helpers live at the end of `styles.css` (`card-subhead`, `note-tight`, `recovery-lead`, `is-text`, `empty-note-tight`, …).
- The stylesheet is layered base → editorial → components → responsive. Add a rule to the section it belongs to instead of appending an override at the end.
- The palette is defined once in `:root`. Every text pair is at least 4.5:1 and every control/chart pair at least 3:1 (WCAG 2.1 AA).
- The page is RTL and Arabic-first. Keep `dir="rtl"`, and keep Latin names/numbers wrapped in `dir="ltr"` or `.num`.

---

## Running locally

No installation is required. Any static file server works:

```bash
# Python
python3 -m http.server 8765
# then open http://localhost:8765

# or Node
npx serve .
```

Opening `index.html` directly from the filesystem also works, but a local server
matches production behaviour for fonts and caching.

The only external request is Google Fonts (Markazi Text, IBM Plex Sans Arabic,
IBM Plex Mono). The site works without it using system fallbacks.

---

## Tests

The smoke test boots a local static server, opens the page in headless Chromium,
and checks the things that break silently: console errors, failed requests,
navigation targets, search, comparison, charts and mobile overflow.

```bash
npm install
npx playwright install chromium   # once, if the browser is not installed yet
npm test
```

It runs at desktop (1440×900), tablet (1024×768, 768×1024), mobile (390×844) and
small-phone (320×700) sizes and exits non-zero on failure.

---

## Deployment

The site is fully static: upload `index.html`, `styles.css`, `data.js`, `app.js`
and the fonts you use. No server-side runtime, environment variables or database.

- **GitHub Pages:** push the repository and enable Pages on the default branch. No build step.
- **Netlify / Vercel / Cloudflare Pages:** publish the repository root; framework preset "none", build command empty.
- **Any web server:** copy the files into the document root.

Recommended caching: immutable, long-lived caching for `styles.css`, `data.js`
and `app.js` when you version file names, otherwise revalidate them; the HTML
should always revalidate so updates appear immediately.

---

## Contributing

Contributions are welcome when they keep the product honest and the page fast.

### Content rules

1. **No raw text.** Never add post or comment quotes, usernames or anything identifying.
2. **No score, ranking or sentiment per company** until the thresholds above are met. If you add a metric, add its sample size and its base.
3. **Sample sizes stay visible.** Every percentage must have its denominator in the markup or the surrounding note.
4. **Weak data stays weak.** Do not "fill in" companies under 5 mentions.
5. **Arabic first.** New UI copy is written in Egyptian Arabic, matching the tone of the existing text. English is for code, data keys and this README.

### Code rules

1. No inline `style` attributes and no inline event handlers.
2. No frameworks or build steps. If a dependency is truly needed, open an issue first.
3. Keep the light editorial design; do not add a dark theme.
4. Keep accessibility intact: labelled controls, visible focus, 44px touch targets, RTL-safe layout, reduced-motion and forced-colors support.
5. Run `npm test` before opening a pull request, and describe any visual change with a screenshot at desktop and mobile widths.

### Reporting data corrections

For a correction, reply or deletion request, contact the group's administration
as described in the page's publication policy. Code issues belong in the
repository issue tracker.

---

## Browser support

Current evergreen browsers (Chrome, Edge, Firefox, Safari) on desktop and mobile.
The page uses modern CSS (`:has()`, `clamp()`, logical properties) and plain ES5
JavaScript, so it degrades gracefully: without JavaScript the static sections,
methodology and policy remain readable.
