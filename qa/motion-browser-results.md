# Local Motion verification — 2026-10-26

Chrome ran `qa/motion-browser-check.html` against the actual local site served
on loopback port 8080. Result: **15 passed, 0 failed**.

All five pages passed at iframe viewport widths **390, 768 and 1280px**:

- Motion Mini available, natural entrances started, no native fallback or animation error.
- Real DOM animation sampled at intermediate opacity with a running browser animation.
- Inline styles restored after cancellation.
- No horizontal page overflow at the tested widths.
- Compact navigation opens and Escape closes it where applicable.
- FAQ opens; gallery navigates/closes and restores focus after the native close event.
- Contact form submit remains blocked and its button remains inert.

These are browser viewport checks, not tests on physical mobile devices.
Reduced-motion startup/change, hidden-tab recovery, focus cancellation and
fallback behavior are additionally covered by `node motion-check.cjs`.
Existing resource, interaction, media and HTTP checks passed (44 HTTP resources).

The original design stylesheet is unchanged. The refinement stylesheet only
appends interaction effects; original Hero filters/overlay, media and fonts
are unchanged. No commit, push or publication was performed.
