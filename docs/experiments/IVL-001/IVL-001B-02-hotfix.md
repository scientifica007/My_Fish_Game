# IVL-001B-02 — Shader link hotfix v0.2.2
Date: 2026-12-11 | LINK_TEST_PASS / FIREFOX_RETEST_PENDING

Owner screenshots: blank canvas in Firefox, status "ERROR: Uniform 'refine' is not linkable between attached shaders." Both comparison modes affected. B-02 v0.2.1 owner runtime FAIL; B-01 remains unchanged.

Root cause confirmed by native EGL 1.5 / OpenGL ES 3.2 Mesa 25.0.7-2 / llvmpipe: both original shaders compile, program link fails ("declarations for uniform `refine` have mismatching precision qualifiers"). GLSL ES default integer precision differs between shader stages. Fix: explicitly declare precision highp int; in both shader sources. No change to geometry, motion or material formulas.

Retest with same EGL/GLES driver: fixed vertex compile PASS, fragment compile PASS, program link PASS. Node syntax PASS; mesh 5/5 and core 12/12 PASS. Native link is not Firefox runtime or visual verification. Owner retest pending; do not claim art acceptance.

Archive AQUORA-IVL-001B-02-v0.2.2.zip, SHA-256 e1694bbff73c4d3a993059c96586c2987c4969bb07c2d38aed3c8c2d7f3d31eb. Updated studio.mjs Git blob 453b485ac03be41de627ee9d59a62978eb788cbe. Archive includes shader-test.log. Use separate directory and port 8768; compare both modes. Prior v0.2.1 remains available in commit b33a5475d9fa05a8b831f5214fcd4da06fc136c4.
