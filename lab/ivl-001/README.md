# AQUORA — IVL-001A diagnostic foundation v0.1.0

Status: PARTIAL_PASS — unit tests passed; Firefox owner-device boot/render/export PASS; detailed controls pending.
This is a deliberately unattractive engineering placeholder, not approved artwork or a playable game. It has no dependencies. Native WebGL2 + ES modules are a temporary adapter, because npm registry DNS was unavailable in the development environment. The intended Three.js/TypeScript/Vite stack remains a candidate for later increments.

## Run locally
From this directory, run `python3 -m http.server 8765 --bind 127.0.0.1`, then open `http://127.0.0.1:8765/` in Firefox or Edge. Stop the server with Ctrl+C. Do not open index.html via file://. No installation or internet needed. WebGL2 is required.

Click the scene if keyboard focus is lost. Arrows or WASD move; Shift fast swim; Esc pauses/resumes; R resets; H toggles HUD; F fullscreen if permitted. Export diagnostics downloads local JSON; it is a rolling diagnostic, not a benchmark. Window blur/hidden tab pauses; resume manually. Scene geometry and current markers are intentionally provisional.

## Tests
`node --test tests/core.test.mjs` (Node 22.16.0 verified). The browser test was blocked before page loading by Chromium ERR_BLOCKED_BY_ADMINISTRATOR for localhost in the development environment; subsequently verified boot/render/export on owner device (Firefox 154.0). No performance or art acceptance claim.

See [R01 evidence](../../docs/experiments/IVL-001/IVL-001A-owner-smoke-R01.md).
