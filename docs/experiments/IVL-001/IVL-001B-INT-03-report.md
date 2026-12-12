# IVL-001B-INT-03 — Clearer forward gaze v0.5.2
2026-12-12 | TARGETED_ART_REWORK / DEVICE_RETEST_PENDING

Owner reports the normal gaze in v0.5.1 still looks partly toward the viewer. Screenshot shows paused normal mode after both treasures collected. Diagnostic: 69.733 s simulation, 3600 rolling frame samples, calculated mean 59.982 FPS, median 58.824 FPS, P95/P99 18 ms, max 33 ms, 0 frames >50 ms and zero dropped simulation time. Device v0.5.1 only; not a benchmark of v0.5.2.

Reconstruct eye interiors from the existing separated sclera/iris layers at new forward-biased positions, not nonuniform horizontal stretching of original painted pupils. Normal closed smile retained; original C03, achievement, contextual pose tiles, renderer and core/world logic unchanged. Both pupils move toward the snout, with far eye narrower and clipped to its aperture. Three-quarter head perspective remains, and reconstructed eyes have simpler detail. No vertical or dynamic target tracking added. Other expression poses unchanged; cross-fade ghosting remains a known limitation. Static comparison inspected at enlarged and approximately gameplay scale in both orientations; aesthetic acceptance pending.

Executed locally: 36/36 Node tests; JS syntax; gaze centroid proxy +51.18/+28.30 px relative to original; original alpha identical. Mesa EGL/GLES3.2 shader compile/link, 16 draw/readback cases including original viewer-facing achievement and translated/tilted draw; no GL errors. 12/12 art hashes; ZIP CRC PASS. No Firefox runtime test on v0.5.2. Pixel proxy is not a perceptual test.

Complete archive AQUORA-IVL-001B-INT-03-v0.5.2.zip, 2435356 bytes, SHA-256 cfe1b3044bc447880acec7261edda70cefc5936a7f3e9af1d11a20799bc5603b. Folder aquora-integration-r03, port 8780. Source, generator and manifest in repository; binary art and logs in local ZIP only. Preserve earlier releases. No deployment or environment changes.
