# AQUORA Character Studio — IVL-001B-01 v0.2.0

Candidate 01 (Aurelia), an original procedural 3D fish geometry/material/motion study. Standalone native WebGL2, no external dependencies, no audio. Not an approved asset or a game. The validated IVL-001A source is unchanged; this studio is separate and does not yet integrate its simulation. The prototype uses analytic mesh deformation rather than a skeletal rig; fin translucency is only approximated (not a physically based transparency solution).

Run from this folder: `python3 -m http.server 8766 --bind 127.0.0.1`, then open `http://127.0.0.1:8766/` in Firefox or Edge. Drag the canvas to orbit, scroll to zoom; use sliders to inspect speed, wave, fins, light and colors. Pause and side view available. Use rate 0 for still inspection. Stop server with Ctrl+C. Do not open file:// (ES modules).

Tests: `node --test mesh.test.mjs`; `node --check studio.mjs`. Five mesh checks passed; prior core regression 12/12 passed. Chromium headless GPU initialization failed in the development environment (EGL/ANGLE); browser/shader rendering, appearance and FPS remain unverified. Owner visual and motion review required before advancing. No GLB export, Blender source or PBR material yet. Model's 35,024 triangles are generated deterministically in browser; no texture downloads. 
