# Restore light-only colors — design

- **Intent:** Return the page to its original warm-light appearance on every device because the automatic dark appearance was not preferred.
- **Approach:** Remove the `prefers-color-scheme: dark` overrides and dark-only surface/accent values from `styles.css`; change the CSS and HTML color-scheme declarations back to light-only. Keep the existing light palette unchanged.
- **Alternatives:** Retain system dark mode and refine the dark palette; not selected because the requested preference is to restore the previous colors. Add a manual theme toggle; unnecessary for this request.
- **Constraints:** Do not change data, copy, layout, or the light color values. Keep the visible keyboard focus ring added during the prior accessibility work.
- **Verification:** Confirm CSS and HTML declare light-only, no dark media palette remains, the light tokens are unchanged, package JSON is valid, and the working tree is clean after commit.
