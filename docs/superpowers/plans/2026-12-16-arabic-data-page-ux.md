# Arabic data page UX improvements Implementation Plan

> **For agentic workers:** Work natively in this session, task by task. Steps use checkbox (`- [ ]`) syntax for tracking. Keep each change small and commit each requested item separately where practical.

**Goal:** Improve scanability, honesty cues, and mobile/keyboard access on the existing Egyptian Arabic RTL data page without changing its factual data.

**Architecture:** Keep the existing static `index.html` + `app.js` + `data.js` + `styles.css` architecture. Add no dependencies; extend the Playwright smoke suite and keep behavior/data rendering in the current files.

**Tech Stack:** HTML, CSS, vanilla JavaScript, Node.js, existing Playwright smoke test.

**Spec:** `docs/superpowers/specs/2026-12-16-arabic-data-page-ux-design.md`

## Global Constraints

- Do not change any existing number, percentage, threshold, or factual claim.
- Keep Egyptian Arabic and RTL; do not add scores, rankings, winners, trends, or sentiment.
- Do not add a dependency or invent a contact email/endpoint.
- Use the source-named `unverified_single` salary tier; its count is derived as `30 - (3 + 11 + 11) = 5` and must be displayed as `غير متحقق`.
- Preserve the existing separate-bar quarterly chart, sample caveat, and detailed quarter table.
- Support keyboard access and WCAG AA contrast; retain skip link and reduced-motion behavior.

## Review Focus

- A zero-match weak-company filter must leave the disclosure, input, and recovery path usable; test empty and populated filters in Task 5.
- Combobox `aria-activedescendant` must always identify a current option, including after clearing/no matches; test keyboard navigation and clearing in Task 9.
- Bidi isolation must keep signed decimals, percentages, sample expressions, and Latin names in order at narrow RTL widths; test representative values and widths in Task 8.
- Dark-mode and hatching/status colors must retain contrast and non-color cues; verify token overrides and pattern/labels in Tasks 6 and 13.
- Contact actions must not create a dead or fabricated destination when configuration is blank; test the configured and unconfigured UI states in Task 10.

---

### Task 1: Reduce repeated caveats and denominator explanations

**Files:**
- Modify: `index.html`
- Modify: `app.js`
- Test: `tests/smoke.mjs`

**Interfaces:** Keep current `details` disclosures; use the exact disclosure label `ليه الرقم ده تقريبي؟` for long classifier explanations. Put existing numerator/base expressions in short figure captions.

- [ ] **Step 1: Add a smoke assertion** that checks repeated methodology links are no more than one per major section, percentage-base lines render as captions, and the same “ذكر الشركة مش تجربة شغل” caveat appears near search and in methodology rather than throughout the report/compare sections.
- [ ] **Step 2: Run `npm test`** (or its browser prerequisite) and confirm the new assertion fails against current markup.
- [ ] **Step 3: Consolidate caveats** in `index.html` and dynamic report/compare templates in `app.js`; keep the underlying factual qualifications and numerator/base values unchanged.
- [ ] **Step 4: Run the relevant smoke check** and confirm one caveat disclosure per applicable group, with no repeated details where another disclosure already exists.
- [ ] **Step 5: Commit** as `content: reduce repeated methodology caveats`.

### Task 2: Confidence hierarchy and three existing key findings

**Files:**
- Modify: `app.js`
- Modify: `index.html`
- Modify: `styles.css`
- Test: `tests/smoke.mjs`

**Interfaces:** Add one closure-scoped `confidenceLevels` object mapping `postType`, `economy`, `salaryDetection` to `ضعيفة`; `topics`, `companyDetection` to `متوسطة`; `roles` to `الأقوى بين التصنيفات`.

- [ ] **Step 1: Add checks** for those exact level mappings, one chip on each relevant stat group, and a findings strip containing only existing values with chips for roles, topics, and company mentions.
- [ ] **Step 2: Run the focused checks** and confirm they fail before implementation.
- [ ] **Step 3: Render confidence chips** beside each relevant group; add the findings strip with existing figures only (roles: Data / AI `79`; topics: learning/growth `121`; company mentions: Wuzzuf `13`), without winner/ranking/trend language. Give the roles value the strongest weight; visually demote weak values and prefix them with `~` or `تقريبًا`.
- [ ] **Step 4: Move technical metrics** (precision, recall, F1 values) out of main-body copy into disclosures or methodology. Keep the existing validation claims/values intact there. Confirm no `عالية` label is introduced.
- [ ] **Step 5: Verify the confidence/finding assertions** and commit as `feat: align stat hierarchy with classifier confidence`.

### Task 3: Honest search and compare labels

**Files:**
- Modify: `index.html`
- Modify: `app.js`
- Test: `tests/smoke.mjs`

- [ ] **Step 1: Add assertions** that the search action describes company mention data and compare text describes the existing mention/comment comparison without promising a winner.
- [ ] **Step 2: Run the focused checks** and confirm existing `شوف التقرير` / `قارن` labels fail the assertions.
- [ ] **Step 3: Rename visible, loading, idle, and aria labels consistently** to describe the actual mention report and comparison; retain existing dimensions only where data exists.
- [ ] **Step 4: Verify** rendered labels and the comparison table contents; commit as `content: clarify report and comparison actions`.

### Task 4: Reorder sections and navigation

**Files:**
- Modify: `index.html`
- Modify: `app.js`
- Test: `tests/smoke.mjs`

- [ ] **Step 1: Add an order assertion** for hero/search → `#featured-companies` → `#key-findings` → `#econ` → `#market` → `#companies-sec` → `#radar` → `#method` → `#policy`; assert nav and footer links target the resulting section IDs.
- [ ] **Step 2: Confirm the order assertion fails** against current DOM order.
- [ ] **Step 3: Move compare controls into the hero/search flow**, move the existing most-mentioned chips into a standalone `#featured-companies` section, add a separate `#key-findings` strip, order the remaining sections per the design doc, and update sticky-nav scrollspy targets and quick links.
- [ ] **Step 4: Run anchor and scroll-offset checks**; commit as `layout: reorder page sections around confidence`.

### Task 5: Collapse and filter weak-data companies

**Files:**
- Modify: `index.html`
- Modify: `app.js`
- Modify: `styles.css`
- Test: `tests/smoke.mjs`

- [ ] **Step 1: Add checks** that 7 regular and 82 weak entries still exist, weak entries are collapsed initially, a visible section-level notice replaces per-row weak badges, and filtering matches case/Arabic-insensitive company names and counts.
- [ ] **Step 2: Confirm the checks fail** against the expanded, unfiltered list.
- [ ] **Step 3: Use native `<details>`** with a labelled filter input, a stable polite result status, and filtering over existing Arabic/English names/aliases. Remove badges from weak list rows only; retain badges in suggestions and report view. Keep all controls keyboard operable and stack them at mobile widths.
- [ ] **Step 4: Test match, no-match, clear, keyboard tab/activation, and mobile layout**; commit as `feat: make weak company list searchable and collapsible`.

### Task 6: Label thin quarters in the independent bar chart

**Files:**
- Modify: `app.js`
- Modify: `styles.css`
- Test: `tests/smoke.mjs`

- [ ] **Step 1: Add checks** for eight independent bars with no SVG/line connector, visible `n` under every bar, text `رقيق` on each under-100 quarter, and the existing quarter table/caveat.
- [ ] **Step 2: Confirm the per-bar status check fails** while preserving passing checks for bars/sample sizes.
- [ ] **Step 3: Add a textual status beneath each thin quarter's bar** and retain the existing hatch pattern and table. Do not add a connecting line or change chart values.
- [ ] **Step 4: Verify** chart structure, text cue, hatch contrast tokens, and table; commit as `ui: label thin quarters beside hatched bars`.

### Task 7: Reconcile salary grades and remove duplicate zero range

**Files:**
- Modify: `index.html`
- Test: `tests/smoke.mjs`

- [ ] **Step 1: Add an assertion** that displayed verification grades total 30 using A=3, B=11, C=11, `غير متحقق`=5, and that `0 نطاقات مرتبات` appears only once in the salary section.
- [ ] **Step 2: Confirm the assertion fails** against current markup.
- [ ] **Step 3: Display the source-documented single-unverified bucket as 5**, derived from the documented total and named bucket, and remove the duplicate published-range display without changing any other salary claim.
- [ ] **Step 4: Verify totals and uniqueness**; commit as `data: show unverified salary bucket`.

### Task 8: Isolate numbers and Latin text in RTL

**Files:**
- Modify: `index.html`
- Modify: `app.js`
- Modify: `styles.css`
- Test: `tests/smoke.mjs`

- [ ] **Step 1: Add browser checks** for representative `n = 621`, `+3.9`, `F1 0.53`, `100+`, percentages, and English company names to remain LTR-isolated at `320`, `390`, and `430` CSS-pixel widths.
- [ ] **Step 2: Confirm** the markup/style check identifies current non-isolated `.num` runs.
- [ ] **Step 3: Use `unicode-bidi: isolate`** and `<bdi>` or `dir="ltr"` for dynamic/static Latin and numeric expressions, including chart labels, generated rows, and names.
- [ ] **Step 4: Run width and overflow checks**; commit as `fix: isolate numeric and Latin runs in RTL content`.

### Task 9: Complete search combobox announcements and state

**Files:**
- Modify: `index.html`
- Modify: `app.js`
- Test: `tests/smoke.mjs`

- [ ] **Step 1: Add keyboard/ARIA assertions** for combobox role/state/controls, listbox/option roles, live result count, active-descendant validity, arrow keys, Enter, Escape, and skip-link focus.
- [ ] **Step 2: Confirm missing result-count and stale-state checks fail** before changes.
- [ ] **Step 3: Keep a stable polite live region mounted** and announce the match count; set/remove `aria-activedescendant` only when that option exists, and ensure the no-match pseudo-option is not selectable.
- [ ] **Step 4: Verify** mouse and keyboard paths plus empty/no-match/clear states; commit as `a11y: complete company search combobox announcements`.

### Task 10: Add a configurable contact path without fabricated details

**Files:**
- Modify: `app.js`
- Modify: `index.html`
- Test: `tests/smoke.mjs`

**Interfaces:** One `CONTACT_EMAIL` config constant in `app.js`, initially empty, with a TODO to replace it with the owner's address. Do not duplicate the address elsewhere.

- [ ] **Step 1: Add checks** that the reply/correction/deletion mechanism exposes a valid `mailto:` action when configured and no broken/fabricated href when empty.
- [ ] **Step 2: Confirm the checks fail** with the existing admin-only text.
- [ ] **Step 3: Add a contact action** that drafts an email with an appropriate subject/body for reply, correction, or deletion requests. With the constant empty, present a clear pending-contact message; do not falsely present a working destination.
- [ ] **Step 4: Verify both config states** and commit as `feat: add configurable policy contact channel`.

### Task 11: Convert header facts to four compact chips

**Files:**
- Modify: `index.html`
- Modify: `styles.css`
- Test: `tests/smoke.mjs`

- [ ] **Step 1: Add a check** for exactly four metadata chips preserving update date, data period, both sample sizes, posts-base note, and the only source.
- [ ] **Step 2: Confirm** the existing five unstructured items do not satisfy the chip assertion.
- [ ] **Step 3: Consolidate sample and denominator details** into one chip and style all four as compact responsive chips.
- [ ] **Step 4: Verify at 320px and desktop**; commit as `ui: compact header metadata into four chips`.

### Task 12: Improve prose width and spacing

**Files:**
- Modify: `styles.css`
- Test: `tests/smoke.mjs`

- [ ] **Step 1: Add style checks** for Arabic body line-height about `1.8`, prose max width `60–70ch`, and consistent paragraph spacing while preserving full-width charts/tables.
- [ ] **Step 2: Confirm** the current base and inconsistent max-width rules fail.
- [ ] **Step 3: Set prose-oriented max-width and paragraph spacing** without constraining data visualization containers or changing text content.
- [ ] **Step 4: Verify** computed styles at mobile and desktop widths; commit as `ui: improve Arabic reading measure and rhythm`.

### Task 13: Add variable-based dark mode

**Files:**
- Modify: `index.html`
- Modify: `styles.css`
- Test: `tests/smoke.mjs`

- [ ] **Step 1: Add checks** for `color-scheme: light dark`, dark variable values under `prefers-color-scheme: dark`, and visible keyboard focus/hatch/text status in both schemes.
- [ ] **Step 2: Confirm** current light-only metadata/tokens fail.
- [ ] **Step 3: Add a dark variable palette** for existing semantic tokens, desaturate warning/status hues as needed for AA contrast, keep pattern and text cues, and avoid hardcoded-color regressions.
- [ ] **Step 4: Verify light/dark computed colors and contrast**, then commit as `ui: support system dark color scheme`.

### Final verification

- [ ] Run `npm test` after a Chromium binary is available; if unavailable, report the exact blocker and run all non-browser/static checks possible.
- [ ] Run defined build/lint scripts if any exist; `package.json` currently defines neither.
- [ ] Run an automated axe/Lighthouse check if available without adding dependencies; otherwise report `Not verified`.
- [ ] Check Chrome at desktop/mobile viewports and Safari at mobile widths when available; report unavailable browsers as `Not verified`.
- [ ] Confirm `git status`, commit list, and that no dataset values outside the documented salary bucket derivation changed.
