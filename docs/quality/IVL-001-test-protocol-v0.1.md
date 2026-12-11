# IVL-001 — Test & Acceptance Protocol v0.1
2026-12-11 | PROPOSED BASELINE — freeze before execution; no test results.

## 1. Experiment
Two variants B hybrid and C full3D. One shared fish asset, simulation, seed, input route, nominal framing and palette. Benchmark 3 runs per variant/browser/resolution; Firefox and Edge on reference HP EliteBook 840 G9; 1920x1080 primary and 1280x720 secondary drawing buffers, refresh rate recorded. 30 s warmup, then 180 s measurement. If native screen cannot display the requested drawing buffer, document offscreen/viewport distinction. Same power mode, plugged/battery state, browser version, GPU acceleration, window visibility and quality High; log deviations. Alternate B/C order; no concurrent renderers, no devtools recording during benchmark. Separate visual video capture from performance sampling to avoid capture overhead. 24 runs planned (2*2*2*3), no fabricated results.

## 2. Route
Each 180 s run: 0–20 idle; 20–50 right/left and diagonal; 50–80 vertical and direction reversals; 80–110 fast swim and current crossing; 110–145 reef corridor and school; 145–165 open water/large creature; 165–180 idle. Input events tick-indexed; actual script, route and camera frozen once implementation exists. Fail on route divergence beyond predefined tolerance; same seed per pair. No arbitrary post-result changes.

## 3. Functional tests
| ID | Check | Expected |
|---|---|---|
| FT01 | arrows/WASD and release | correct XY signs, no stuck key |
| FT02 | diagonals | normalized input, no speed multiplier |
| FT03 | Z invariant | player z=0 throughout |
| FT04 | reset and deterministic replay | identical state for same seed and input within numeric tolerance |
| FT05 | pause/blur/hidden | stops simulation, clears input, no jump |
| FT06 | world bounds | no exit, outward velocity removed |
| FT07 | current | drift and shared direction cues |
| FT08 | reversal | continuous visual rotation, no mirroring |
| FT09 | camera | follows smoothly, no unintended roll/zoom |
| FT10 | renderer switch | same seed/route, old resources disposed |
| FT11 | resize and local offline serving | usable UI and no external requests |
| FT12 | unavailable/lost WebGL context | clear failure/recovery, no silent crash |
| FT13 | diagnostics | valid JSON with raw data and metadata |
| FT14 | sustained operation | no uncaught critical errors; inspect repeated resets for leaks |

Automated checks plus manual tests on reference device; precise numerical tolerances set before execution. All NOT_TESTED.

## 4. Performance metrics
Use requestAnimationFrame intervals in milliseconds, not claimed GPU timings. Median FPS = 1000 / median interval; P95/P99 via nearest-rank percentile on sorted intervals. Record every sample, number >50 ms, max, render calls and triangles per frame when available, dropped simulation time and errors. High profile provisional thresholds at primary resolution: median FPS >=59, P95<=20ms, P99<=33.3ms, critical WebGL/JS errors=0, control tests pass. Record 60Hz/other refresh cap; any incompatible refresh setup marked inconclusive, not automatically failed. Each run reported separately; no averaging away failures. Secondary resolution is diagnostic, not substitute for primary unless explicitly agreed. Report missing metrics as UNKNOWN.

## 5. Art evaluation
Original game-wide AQ rubric retained in MFG-03 art direction. For the lab, score applicable criteria with anchors 0=absent/broken, 1=poor, 2=basic/placeholder, 3=good, 4=very good, 5=excellent vs owner-approved reference. Weighted score sum(w*s/5)/sum(w)*100. Criteria: fish form 10; motion 15; colors 10; light 10; depth 10; environment 10; EMH 10; effects 5; ecosystem 5; clarity 5; comfort 5; interactive feedback 5. Clarity evaluates fish and visual navigation, not treasure/hazards absent from lab. Inapplicable criteria explicitly marked N/A with rationale and weights normalized; do not score missing required art as N/A. Target >=90 remains provisional until visual references and anchors reviewed. Owner aesthetic assessment required; automated performance is not a proxy. Require no score <3 on mandatory criteria and owner approval of fish and integrated scene. Evidence: identical framing captures, idle/slow/fast/reversal videos, current interaction video, owner feedback, evaluator notes. Rejected vector studies cannot serve as benchmark.

## 6. Noncompensable gates
G1 correct controls/XY invariant; G2 organic motion and continuous turn; G3 fish remains visible/readable; G4 coherent field motion; G5 visual comfort and no intrusive effects; G6 stable run with zero critical errors; G7 measured performance at agreed device/profile; G8 licensed/provenanced assets; G9 owner explicitly accepts visual quality. PASS only if all applicable gates evidenced. Placeholder prototypes only qualify for intermediate engineering gates, not overall visual PASS. Missing reference/device/variant => NOT_TESTED or INCONCLUSIVE, not PASS.

## 7. Decision and PDCA
Report raw data, screenshots/video, test status, deviations, comparison and limitations. Prefer better art/motion subject to noncompensable performance/clarity gates. If neither variant passes, improve or revisit engine/asset pipeline; do not lower target to justify results. If both pass, select based on artistic quality, frame stability, production costs and maintenance. No final choice without owner review. Version any protocol amendment before rerun and retain old results.
