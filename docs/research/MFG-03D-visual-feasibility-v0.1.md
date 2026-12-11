# MFG-03D — Visual Excellence & Feasibility
Date: 2026-12-11 | Status: IN_PROGRESS — theoretical study documented, experimental verification pending.

## Artistic references
ABZU: underwater composition, scale, schools and collective motion.
Ori and the Will of the Wisps: cinematic lighting, layered organic landscapes.
GRIS: palette discipline, negative space and composition.
References are analytical only; no asset copying. Original art must be produced and assessed separately.
Sources: https://store.steampowered.com/app/384190/ABZU/ ; https://www.gdcvault.com/play/1027375/The-Art-of-Ori-and

## Alternatives (hypotheses, not measured scores)
| Criterion | Weight | Advanced 2D | Hybrid 2.5D | 3D rendering / 2D gameplay |
|---|---:|---:|---:|---:|
| Visual potential | 20 | 17 | 19 | 19 |
| Motion | 20 | 16 | 19 | 20 |
| Light/materials | 15 | 10 | 13 | 15 |
| Depth | 10 | 7 | 10 | 10 |
| Performance | 15 | 14 | 12 | 9 |
| Asset production | 10 | 7 | 7 | 6 |
| Scalability | 5 | 4 | 5 | 5 |
| Web suitability | 5 | 5 | 5 | 4 |
| Total | 100 | 80 | 90 | 88 |

Prioritize paired comparison B (hybrid) and C (full 3D). Same simulation, character, lighting intent, camera and scripted route. Advanced 2D remains a fallback. Scores are estimates with no statistical inference or empirical claim.

## VEF register
VEF-01 references: initial review complete.
VEF-02 advanced fish concept: OPEN.
VEF-03 original environment concept: OPEN.
VEF-04 asset pipeline: theoretical proposal complete.
VEF-05 alternatives: theoretical comparison complete; experiment pending.
VEF-06 lighting: proposal complete.
VEF-07 organic animation: proposal complete.
VEF-08 performance: NOT_TESTED.
VEF-09 acceptance: draft protocol documented separately.
VEF-10 final visual decision: OPEN.

## Candidate stack
Three.js WebGLRenderer + TypeScript + Vite, Blender/GLB for original assets; GLSL for water effects. Three.js supports WebGL 2 and skinned/morph animation, and Vite supports static builds. Pin tested versions when implementing; none is selected as the final game architecture yet.
- https://threejs.org/docs/pages/WebGLRenderer
- https://threejs.org/manual/pages/animation-system.html
- https://vite.dev/guide/static-deploy
- https://docs.blender.org/manual/en/latest/addons/scene_gltf2.html

## Production priorities
Fish: convincing organic topology, distinctive gold/turquoise palette, translucent fins, fine material details, continuous turning. Environment: modular original reef/rocks/vegetation; depth fog, caustics, directional light, soft shafts, physically inspired attenuation, restrained bloom; shared current field. Advanced volumetrics and refraction are optional experiments.
Do not substitute geometric placeholders for art acceptance. Compare with owner-approved original art targets before final acceptance. Build an isolated visual lab before implementing full GDD or final game architecture.
