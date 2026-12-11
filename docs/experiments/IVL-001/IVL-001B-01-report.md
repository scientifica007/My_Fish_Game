# IVL-001B-01 — Character Studio v0.2.0

Date: 2026-12-11 | CANDIDATE_IMPLEMENTED / MESH_TEST_PASS / BROWSER_AND_ART_PENDING

## Scope
Aurelia (working name), Candidate 01, an original parametrically generated 3D fish, independent inspection studio. Body tapered via cubic profile; forked caudal fin, dorsal/anal membranes, paired pectorals, two modeled eyes, eight material categories. 35,024 triangles, 105,072 vertex records, 9 floats per record. Vertex shader performs a continuous body wave plus fin displacement and adjusts body normals. Fragment shader computes procedural scale pattern, gill shading, fin ribs, ambient/directional and specular lighting, three palettes. Controls: orbit +/-180 degrees, pitch, zoom, swim rate, body amplitude, fin flexibility, light strength/direction, palette, pause, reset and side view. Native WebGL2 and local ES modules, no music, dependencies, runtime network service or game mechanics.

## Verification
Node 22.16.0: mesh tests 5/5 PASS; studio syntax PASS; IVL-001A regression 12/12 PASS. Initial mesh test 4/5, excessive zero normals on collapsed parametric poles; corrected by sampling interior derivatives, now all tested normals unit length. Tests verify finite attributes, deterministic geometry, material IDs/UV bounds, normal length and spatial bounds, outward body normals. These do not validate rendering, anatomical beauty or motion. Chromium 144 headless failed during EGL/ANGLE display initialization; screenshot not obtained, shader compile/link and browser runtime NOT_TESTED. User device verification required.

## Deviations
Standalone studio, not yet integrated into IVL-001A simulation. Analytic vertex deformation instead of skeletal rig, procedural surface appearance instead of full PBR, approximate fin translucency (not validated physical transparency). No Blender/GLB source or export; no final asset approval. Temporary native WebGL2 retained rather than committing to Three.js, no external assets. FPS diagnostic not controlled benchmark. Do not score visual quality without actual observation. Earlier rejected vector designs remain rejected.

## Delivery
AQUORA-IVL-001B-01-v0.2.0.zip (9248 bytes); SHA-256 8a5d7e7ed7b16d0be0bf8a4874b9cab20bbac9bb7e27be164aba5fcbd715db33.
Repository source under lab/ivl-001b; five file Git blob hashes matched local files:
index.html 19b3afb17f747b8e77cc0d6d107b94013c13bc7f
mesh.mjs 2137616e2c9a0d6aef533b75ac2f0b94ba228bab
studio.mjs 1a52b5b5292c45c403fa3ef4951587f4b9dfadcb
mesh.test.mjs 2815c88c8c38e8bbc35cc7917454ee9de6699270
README.md 9bd794e6e73a4c3a7138580cc25772b0bc24d55f
Archive additionally includes local test.log. No deployment.

## Owner evaluation
Run the studio on loopback port 8766; confirm RUNNING CANDIDATE, visible shape and both flanks, orbit/zoom, pause/resume, slow/fast swimming, body wave, independent fin motion, palette and light changes. Inspect side/front/back for seams, unnatural eyes, fin attachment, color/shape, material artifacts and motion. Send screenshot and observations; visual quality approval remains open. Next increment: refine/reject candidate per owner feedback, then integrate with simulation only after character quality is satisfactory.
