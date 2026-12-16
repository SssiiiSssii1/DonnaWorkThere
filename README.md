# donnaWorkThere

Live site: https://donna-work-there.vercel.app

A static, Arabic-first dashboard of what people say in one Egyptian tech community about companies, interviews, salaries and the market: company search in Arabic and English, the most-mentioned companies, interview and waiting-time talk, and market and economy talk.

## Where the data comes from

- One private Facebook group: "Don't work there (Tech ONLY)", about 38,000 members.
- 621 posts and 1,967 comments, 8 February 2025 to 15 December 2026.
- Aggregated and anonymised: no names, and no post or comment reproduced verbatim.

## How the page works

- One self-contained `index.html`: styles and scripts inline, no build step, no backend.
- Search and the company report are one card. Pick a company from the search box or the chips and the report opens right under it; pick nothing and no report block shows.
- Shareable URLs: `?company=<slug>` opens a report, `?company=<slug>&compare=<slug>` opens a report plus the two-company comparison.
- The compare block under the report is always open: two selects and one table.
- `app.js`, `styles.css` and `data.js` are earlier copies; the page does not load them.

## Run locally

```
npm start
```

Then open http://localhost:8765. Any static server works too (`python3 -m http.server 8765`).

## Deploy

The repository is connected to Vercel: every push to `main` deploys to https://donna-work-there.vercel.app.
