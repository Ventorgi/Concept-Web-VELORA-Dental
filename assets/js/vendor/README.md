# Motion for JavaScript

- Version: **14.6.0** (pinned, standalone browser distribution).
- Source: https://cdn.jsdelivr.net/npm/motion@14.6.0/dist/motion.js
- License: MIT, included in `MOTION-LICENSE.md`.
- Official installation guide: https://motion.dev/docs/quick-start
- SHA-256: `5cd165acfdf8e14ca5358c3d876142e5465419ee0d100bcf195da474cf8db2bf`.

The unmodified distribution is served locally via a classic `defer` script on
all five pages, before `assets/js/script.js`. It exposes `window.Motion` without
React, npm, a build step, or a runtime CDN request. `build-site.cjs` retains the
same script reference if pages are regenerated.

The application now uses `Motion.animateMini` for CSS-property entrances, compact
navigation opening, FAQ answers, and gallery images. It enhances the restored
design without changing the Hero media filters or overlay. Original CSS hover
and scroll-driven individual transforms remain intact. Each entrance has one
owner; native Web Animations provides a fallback if Motion is unavailable.

The site handles reduced motion, hidden tabs, focus, pending entrances, and inline
style cleanup. `window.veloraMotion` exposes local diagnostics without product UI.
Loading Motion alone does not automatically apply this accessibility policy.
