# Restore light-only colors Implementation Plan

> **For agentic workers:** Work natively in this session. Steps use checkbox (`- [ ]`) syntax.

**Goal:** Restore the original warm-light palette as the only appearance.

**Architecture:** Keep the existing HTML/CSS theme. Remove the dark-mode override, restore light-only color-scheme declarations, and retain the keyboard focus-ring fix.

**Tech Stack:** Static HTML, CSS, Node.js for inline verification.

**Spec:** `docs/superpowers/specs/2026-12-16-restore-light-only-design.md`

## Global Constraints

- Do not change data, copy, layout, or the light color values.
- Keep the visible keyboard focus ring added during the prior accessibility work.
- Add no dependencies.

## Review Focus

- Light surfaces and tokens stay byte-for-byte unchanged; assert representative root token values.
- Native controls return to light rendering; assert HTML meta and CSS `color-scheme: light`.
- Keyboard focus remains visible; assert `.searchrow input:focus-visible` still declares a solid focus outline.
- The dark palette is fully removed; assert no `prefers-color-scheme: dark` block remains.
- JSON and JavaScript remain parseable; run Node syntax/JSON checks.

---

### Task 1: Restore light-only theme

**Files:**
- Modify: `index.html`
- Modify: `styles.css`
- Test: Inline Node assertions (no persistent tests directory, per the existing request)

- [ ] **Step 1: Confirm the inline assertions fail before the change.** Check the HTML scheme is `light`, CSS root scheme is `light`, the dark media block is absent, representative light tokens retain their current values, and the input focus ring remains declared.
- [ ] **Step 2: Remove the dark-only token overrides and dark-specific styling from `styles.css`; set the root and metadata color scheme to `light`. Keep the existing light token values and focus rule unchanged.**
- [ ] **Step 3: Run the same assertions, `node --check app.js`, `node -e "JSON.parse(require('fs').readFileSync('package.json'))"`, and `git diff --check`; confirm all pass.**
- [ ] **Step 4: Commit as `ui: restore original light-only palette`.**
