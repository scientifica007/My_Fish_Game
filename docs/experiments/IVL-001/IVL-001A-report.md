# IVL-001A — Engineering Foundation v0.1.0
Date: 2026-12-11 | Status: PARTIAL_PASS / DEVICE_SMOKE_PENDING

## Scope delivered
Pure ES module simulation, 60 Hz fixed steps, bounded catchup, interpolated XY pose, normalized diagonal input, directional acceleration/deceleration, fast swimming, bounded current, boundary clamp, continuous angular change, smoothed camera, rolling frame statistics, JSON export, temporary native WebGL2 diagnostic adapter. HTML shell has explicit PLACEHOLDER warning. No game mechanics, music, third-party assets, network service, final art or deployment.

## Deviations and limitations
D-A01: npm registry DNS EAI_AGAIN for three/vite/typescript. Instead of blocking core work, use native WebGL2 and ES modules with zero runtime dependencies. No npm lockfile or TypeScript/Vite build was produced. This is an interim adapter; no permanent architecture selection.
D-A02: Chromium 144.0.7559.96 headless test failed before page load with ERR_BLOCKED_BY_ADMINISTRATOR on http://127.0.0.1:8765/. Browser, shader compilation, keyboard events, context loss, visual rendering, JSON download and offline serving are NOT_TESTED at runtime. Do not infer PASS from source inspection.
D-A03: diagnostic geometry only, not a real fish rig, environment or 3D scene; seeded ecological state, asset pipeline, renderer switch, full diagnostics schema and benchmark route deferred. Current field visualization is a debug grid, not cinematic water. Rolling statistics sorted per rendered frame and allocate memory; not fit for benchmark acceptance yet.
D-A04: first unit run 11/12: diagonal comparison used strict floating point equality; values differed by ~1.1e-16. Replaced assertion with 1e-8 tolerance; no simulation code changed. Final run 12/12.
D-A05: no art approval and no owner-device tests; IVL-001B should follow successful device smoke verification, not an automatic overall PASS.

## Executed verification
Node v22.16.0: node --test tests/core.test.mjs, final 12 passed, 0 failed.
| Test | Status |
|---|---|
| arrow signs/WASD | PASS |
| opposing keys cancel | PASS |
| current bounded | PASS |
| normalized diagonal speed and Z invariant | PASS |
| fast and deceleration | PASS |
| world boundary clamp | PASS |
| deterministic route | PASS |
| bounded continuous turn | PASS |
| fixed-step chunk invariance | PASS |
| catch-up bound/discarded time | PASS |
| interpolation and camera | PASS |
| percentile and rolling recorder | PASS |

The six source/test files were compared by Git blob SHA-1 between locally tested files and the repository tree; all six matched:
- index.html a81df97bab07daad0203312127c12168ebf29217
- src/app.mjs 4d1d8ab6780bb7aac928edf8123c6d12ca527f8d
- src/core.mjs 68fc4523f4fab738a3d8786fcc88305fcf8fda5c
- src/metrics.mjs dd56f3aff43695339a704bc1790f5d5a2c70638e
- src/renderer.mjs c59d778f97f64d0098c02d3605772efed5a23e31
- tests/core.test.mjs b4c6542e7c25463734361ac4027466d96d301466

## Owner smoke test (pending)
Follow lab README. Confirm RUNNING, correct up/down/left/right, diagonal, shift, pause/resume, reset, camera, current indicators, HUD, local JSON export. Note browser/device and errors. Export diagnostics; FPS values are descriptive only, not the frozen performance benchmark. No deployment.

## Decision
Keep the independent core; validate browser before claiming engineering foundation complete. Next: IVL-001B character and motion, original art candidate and owner review, after smoke test. The rejected visual studies remain excluded.

## Subsequent evidence (R01)
The historical environment blocker above remains recorded. Owner subsequently verified Firefox boot/render/export on 2026-12-11. See [R01](IVL-001A-owner-smoke-R01.md). Current status PARTIAL_PASS / DEVICE_SMOKE_PASS; detailed control checks and benchmark not fully verified.
