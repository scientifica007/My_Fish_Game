# EXP-01 — Far-eye compositing correction v0.4.1
2026-12-12 | OWNER_RUNTIME_OBSERVED / TARGETED_FIX_TESTED / DEVICE_RETEST_PENDING

Owner screenshots show Firefox RUNNING EXPRESSIONS, fear/anger/determination at intensity 1 and displayed 60 FPS (instant diagnostic, not benchmark). Owner reports far eye appears superimposed. Confirmed by inspection: old warm-color contour mask has holes at dark/white far-eye pixels (minimum alpha 0), leaving underlying original features visible even at full expression intensity.

Corrected all six patches with local silhouette-aware horizontal alignment and opaque replacement in far-eye core, keeping remaining regions unchanged outside local edit. Edge color extension avoids sampling transparent background. Original fish.webp, mesh, shader, emotion code and all previous packages unchanged. At partial intensities and during cross-fades, ghosting may still occur; this is not a separate eyelid/pupil rig. Local contour alignment is approximate and visual owner acceptance remains open.

Executed: 6/6 mask checks, each 7957 opaque original-silhouette pixels in x>=1145, 195<=y<=315, base alpha>245. Previous masks all had min alpha 0 there; corrected min alpha 255. Lab units 11/11, JS syntax PASS. Native EGL/GLES3.2 Mesa compile/link PASS; 8/8 draw/readback PASS, zero GL errors; same alpha and left half for full poses. Historical core regression unchanged, not rerun in this increment. Static face previews inspected. Browser retest required.

Archive AQUORA-IVL-001B-EXP-01-v0.4.1.zip, 3400953 bytes, SHA-256 8c26a3774d8ef4a0b92786b893b25ccecbb072da4fa82a54f996e6af95422f4e. ZIP CRC and 8 asset hashes PASS. Port 8774; folder aquora-expressions-r02. Corrected binary patches in complete ZIP, not GitHub; updated manifest and test documented in Git. No deployment or changes to approved original.
