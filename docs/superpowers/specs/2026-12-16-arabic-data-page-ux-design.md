# Arabic data page UX improvements — design

## Intent
Make the existing Arabic RTL data page easier to scan and navigate while making the strength and limits of each classifier more visible. Keep the Egyptian Arabic voice and the current source-driven honesty policy.

## Goals
- Reduce repeated caveats and methodology links without losing their meaning; show each figure's existing count/base beside it.
- Give statistics visual weight that matches the explicitly requested confidence levels and keep technical validation metrics out of the main body.
- Reorder the page, clarify action labels, and make the 82-company weak-data list collapsible and filterable.
- Improve keyboard/screen-reader search, number isolation, mobile reading comfort, metadata, contact path configuration, and optional variable-based dark mode.
- Keep existing data values and factual claims unchanged. The only displayed salary tier addition is the source-documented `unverified_single` bucket: the source names that bucket and totals 30 figures; the three displayed grades total 25, so the remaining 5 are derived from those documented values.

## Non-goals and anti-goals
- No scores, rankings, winners, trends, sentiment, unsupported categories, or new company/report data.
- No framework rewrite or new runtime dependency.
- Do not connect the quarterly chart points; it already uses separate bars and must remain so.
- Do not invent a contact email or endpoint. Leave one clearly marked configuration TODO until the owner supplies the real value.

## Approaches
1. **Incremental vanilla-page changes (selected).** Keep `index.html`, `app.js`, `data.js`, and `styles.css`; add small focused behaviors and styles, extend existing smoke coverage, and commit changes in item-sized groups where practical. This preserves current rendering and data flow and avoids dependencies.
2. **Framework/component rewrite (rejected).** Rebuilding the static page would introduce dependencies and migration risk without helping the requested information hierarchy, accessibility, or disclosure behavior.

## Product and visual direction
- Domain: group posts, company mentions, interviews, salary figures, comments, classifier validation, sample sizes, and methodological caveats.
- Color world: paper, ink, muted graphite, deep green, and amber warning/hatch marks. Preserve the existing palette and semantic use rather than introducing a generic multi-color dashboard.
- Signature: compact confidence cues beside statistics, with the strongest validated classifier carrying more visual weight and weak signals visibly demoted.
- Reject generic oversized KPI grids, decorative chart trends, and color-only confidence labels. Keep the existing warm, editorial character and use text plus shape/pattern cues.

## Design decisions
- Shared `confidenceLevels` maps classifier keys to `ضعيفة`, `متوسطة`, or `الأقوى بين التصنيفات`; never use `عالية`. Requested classifier assignments: post type, economy, and salary detection are weak; topics and company detection are medium; roles are strongest. Technical precision/recall/F1 figures stay in disclosures or methodology, not in the main body.
- Page order: hero/search (including the company report and compare controls), a separate most-mentioned companies section, a three-item findings strip chosen from existing computed data and carrying confidence chips, economy, job market, companies, reading guide, methodology, publishing policy. Move the existing most-mentioned shortcuts into that separate section. Update sticky navigation and quick links to the resulting section anchors.
- Main search action describes its mention-count/company-data report; compare action describes the existing mention/comment comparison without implying a winner or quality judgement. Existing company dimensions may remain available only where present in source data, with an appropriate confidence cue.
- Search retains a native input combobox with listbox options, arrow navigation, Enter selection, skip link, and stable live region; announce match counts and keep `aria-activedescendant` synchronized.
- Weak companies use one section-level notice and a collapsed `<details>` list with an associated filter input. Filtering works without a mouse and on narrow screens; badges remain in search suggestions and company reports.
- Quarterly chart stays eight independent bars with sample size under each; hatching remains for quarters below 100 posts and each such quarter receives a visible text label. Keep the caveat and detailed table.
- Salary verification tiers expose the source-named `unverified_single` bucket (5 derived figures) as `غير متحقق`. Show zero published ranges once.
- Contact configuration uses one empty email/endpoint constant with a TODO and renders a direct `mailto:` route only after the actual address is set. Do not fabricate an address.
- Metadata becomes four compact chips while retaining date, data period, both sample counts, the posts denominator note, and the sole source.
- Prose uses approximately 60–70ch maximum width, Arabic body line-height about 1.8, and consistent paragraph spacing. Isolate numbers and Latin names in bidi-safe markup/CSS.
- Because the current palette is CSS-variable based, add a `prefers-color-scheme: dark` variable set and advertise `color-scheme: light dark`; preserve AA contrast and visible focus.

## Constraints and verification
- Do not change any number, percentage, threshold, or factual claim.
- Keep Arabic copy and RTL except where the request explicitly asks to consolidate caveats/labels.
- No new dependencies.
- Test behavior at mobile widths and in Chrome and Safari when available. Run existing tests, build/lint commands if defined, and an automated accessibility check if tooling is available. Current `npm test` cannot launch because the Playwright Chromium binary is absent; `package.json` currently has only a test script and no build/lint scripts. Report unavailable checks rather than claiming success.
