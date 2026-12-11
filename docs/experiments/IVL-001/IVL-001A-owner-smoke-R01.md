# IVL-001A — Owner device smoke evidence (R01)

Date: 2026-12-11. Build v0.1.0, source commit e2dd43c14704bb26fcb17a5cd0063e75db75d951.
Evidence: owner terminal transcript, screenshot, and exported diagnostic JSON. Original private evidence retained outside this public repository; only non-identifying technical summary and SHA-256 recorded.

## Verified
Archive SHA-256 check and ZIP validation PASS; extraction and loopback HTTP server PASS. HTML and four JS modules returned HTTP 200. Firefox 154.0 on Ubuntu x86_64 displayed running WebGL2 placeholder, fish and HUD; JSON export succeeded. favicon.ico 404 is non-blocking. Reported diagnostic errors empty. Reference device reported in project context; GPU and refresh rate UNKNOWN.

## Recalculated diagnostic
JSON SHA-256: 7355698f3ff1767894f092b184d61145f0e43c5dcd10ec246016ed8b84d5227c (40227 bytes).
Export UTC 2026-12-11T21:27:43.279Z. Drawing buffer and viewport 1536x859, DPR 1.25.
| Metric | Value |
|---|---:|
| Frame samples | 4912 |
| Sum intervals (s) | 82.260 |
| Mean interval (ms) | 16.746743 |
| Median interval (ms) | 17 |
| Median-derived FPS | 58.823529 |
| Aggregate FPS | 59.713105 |
| P95 / P99 (ms) | 18 / 18 |
| P99.9 (ms) | 34 |
| Max (ms) | 44 |
| Population SD (ms) | 1.216150 |
| Intervals >20 ms | 35 |
| Intervals >33.3 ms | 6 |
| Intervals >50 ms | 0 |
| Dropped simulation seconds | 0 |
| Draw calls / triangles (last frame) | 1 / 129 |
| Reported errors | 0 |

Nearest-rank percentiles reproduce the export. 4809/4912 intervals are 16–18 ms (97.903%). State tick=4935, t=82.25 s, z=0, y=-12 (lower bound). Screenshot is later/different state (tick 5812, P99=19 ms); do not combine samples. Observed state is consistent with movement/bounds, not proof of all input cases. Millisecond quantization explains sensitivity of median-derived FPS. No rounding of 58.82 to a formal threshold PASS.

## Decision
DEVICE_SMOKE_PASS for boot/render/diagnostic export in Firefox. Unit evidence 12/12 remains valid. Individual keyboard, pause/reset/fullscreen, context-loss, offline isolation, Edge, and long-run checks remain unconfirmed unless explicitly tested. IVL-001A PARTIAL_PASS / DEVICE_SMOKE_PASS; IVL-001B ready for owner authorization. No full benchmark: one rolling 82.26 s sample, nonreference resolution, unverified refresh/GPU, placeholder with 129 triangles, no controlled paired render variants. No visual approval. No final engine selection. No new code in this checkpoint. 
