# AQUORA — IVL-001B-02 refinement v0.2.1

Candidate 01 received favorable owner feedback on appearance, fluid motion and controls; further improvement is welcome. This separate revision retains the same mesh, palettes, controls and baseline studio. Use Comparison to switch between Original 01 and Refined 02. Refined mode anchors fin flex to the corresponding root coordinate, adds a mouth cue and scale arcs, and blends fin membranes in a separate pass after opaque geometry. Original comparison mode reproduces the earlier single-pass shader path, not a separate archived executable. The original v0.2.0 remains unchanged.

Run `python3 -m http.server 8767 --bind 127.0.0.1` from this folder; open `http://127.0.0.1:8767/`. Stop server with Ctrl+C. No installation or runtime network dependencies. Use Pause to compare at the same phase. Check fin roots, overlapping membranes, mouth, scale details and motion from both flanks and front/back. Reset restores refined mode.

Tests: `node --check studio.mjs`; `node --test mesh.test.mjs` (5/5 passed). IVL-001A core regression 12/12 passed separately. Chromium navigation blocked by administrator before load; actual shader execution, visual results and FPS remain unverified for this revision. Transparent pass is approximate, not sorted per triangle, with incomplete fin normal correction; overlap artifacts possible. Refined mode submits the same mesh twice (70,048 triangle submissions vs 35,024 in baseline); discarded fragments are not visible geometry. No performance improvement claim. No final art approval, no GLB or game integration.

## Hotfix v0.2.2
Both shaders explicitly declare `precision highp int;`. Original link failure reproduced and corrected link verified using Mesa OpenGL ES 3.2 (llvmpipe). Firefox device retest pending. No artistic changes.

## Refinement v0.2.3 — neutral face
Owner confirmed v0.2.2 displays in Firefox, praised fin translucency and rejected the smiling mouth. Remove only the added mouth shading cue; retain all other visual formulas and controls, including the shader precision fix. No new anatomical mouth modeled. Run on loopback port 8769 instead of 8767. Native GLES compile/link and unit regression tested; owner visual retest pending.
