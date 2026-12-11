# IVL-001B-02 — Neutral face refinement v0.2.3
Date: 2026-12-11 | OWNER_RUNTIME_PASS_V0.2.2 / V0.2.3_LINK_PASS / VISUAL_RETEST_PENDING

## Owner evidence
Firefox screenshot shows RUNNING CANDIDATE, visible fish, Refined 02, Pearl/teal, orbit -98, elevation -6, zoom 0.65, 60 FPS displayed (diagnostic only), 2 draws. Owner reports the new model is very close to the old one, praises fin translucency, explicitly rejects smiling mouth. Previous v0.2.1 shader-link failure resolved on owner device. No final aesthetic approval; no formal benchmark.

## Decision
Preserve refined fin translucency, mesh, body wave, fin movement, scale arcs, palettes, controls and both comparison modes. Remove only the added mouth shading cue in refined fragment shader. Do not introduce another mouth or alter anatomy in this increment. Original 01 and v0.2.2 preserved historically. Neutral face is a target, subject to actual owner review.

## Verification
Targeted source diff PASS: studio.mjs equals v0.2.2 minus exact mouthOffset/mouth/base shading statements. HTML, mesh and mesh tests byte-identical. Node syntax PASS, mesh 5/5 PASS, core 12/12 PASS. Native EGL/Mesa OpenGL ES 3.2 llvmpipe vertex and fragment compile PASS, program link PASS. ZIP CRC PASS. No new browser draw or visual test performed; device retest pending.
Updated studio.mjs blob: 1f77b498ca6f8a76fa55f0f657d16979dbd2d421.
Updated lab README blob: 95d3b59712df122cba1e83cc88aaf21e3f15dac6.
Archive AQUORA-IVL-001B-02-v0.2.3.zip (10495 bytes), SHA-256 e6556f0a7f34f463cd0046bae048c26793e9403cbbcfeed9b6225793de47bf86. Run from aquora-ivl001b-r03 on port 8769.
No deployment, game integration or new geometry. Next: owner checks neutral face, fin appearance and motion; then proceed to simulation integration if satisfactory.
