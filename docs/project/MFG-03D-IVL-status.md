# Project checkpoint — 2026-12-11
| Item | State |
|---|---|
| MFG-01 / 02 | APPROVED / COMPLETE; concept v0.2 unchanged |
| MFG-03 | ART_DIRECTION_DRAFT |
| MFG-03A/B/C | REWORK_REQUIRED — owner rejected previous visual quality |
| MFG-03D | IN_PROGRESS — theoretical study documented |
| IVL-001 | ARCHITECTURE_DRAFT_DOCUMENTED |
| IVL-001A | PARTIAL_PASS — implementation and unit tests complete; Firefox device smoke PASS; detailed controls pending |
| IVL-001B-01 | FAVORABLE_INITIAL_OWNER_FEEDBACK — shape, fluid motion, controls |
| IVL-001B-02 | REFINEMENT_IMPLEMENTED / DEVICE_REVIEW_PENDING |
| IVL-001C–E | NOT_STARTED |
| MFG-04 GDD / MFG-05 final architecture | NOT_STARTED |

Owner authorized continuing and documentation. This checkpoint supplements the initial roadmap; IVL precedes full GDD and architecture as an isolated feasibility experiment, not a change to the approved core scenario. The next increment is IVL-001A after owner acceptance of experimental design. No code, dependencies, workflows, deployment or tests created by this documentation commit. No final asset or renderer approval. 

## IVL-001A checkpoint
Core simulation, input, diagnostic native WebGL2 adapter, camera and rolling metrics implemented. 12/12 Node unit tests passed. npm DNS failure blocked Three.js/Vite installation; Chromium localhost access blocked by environment. Owner device smoke test PASS for boot/render/export in Firefox. No art acceptance, no performance benchmark, no deployment. See [report](../experiments/IVL-001/IVL-001A-report.md).

## Owner smoke R01
[Evidence summary](../experiments/IVL-001/IVL-001A-owner-smoke-R01.md): 4912 intervals, aggregate 59.71 FPS, P95/P99 18 ms, zero >50 ms and zero reported errors. IVL-001B ready for owner authorization; no art or formal performance acceptance.

## Character Studio checkpoint
Owner approved proceeding to B. Candidate 01 source and report committed, separate from A. 5 mesh tests and 12 core regressions passed; browser blocked by EGL/ANGLE, art acceptance open. See [report](../experiments/IVL-001/IVL-001B-01-report.md).

## B-02 checkpoint
Owner welcomed refinement. Original preserved; comparison studio with fin root flex, translucent membranes and surface details. 17/17 unchanged mesh/core tests PASS; new browser rendering not tested. See [report](../experiments/IVL-001/IVL-001B-02-report.md).

## B-02 hotfix
Owner runtime FAIL v0.2.1 (shader uniform precision mismatch). v0.2.2 native GLES compile/link PASS, 17/17 unit tests PASS. Firefox retest pending; no art approval. [Report](../experiments/IVL-001/IVL-001B-02-hotfix.md).

## B-02 neutral face refinement
v0.2.2 owner runtime PASS, positive fin translucency feedback and negative smiling mouth feedback. v0.2.3 targeted correction, 17/17 unit tests and native shader link PASS; device visual retest pending. [Report](../experiments/IVL-001/IVL-001B-02-neutral-face.md).

## Parallel 2D experiment
Owner approved testing a natural-inspired 2D character. IVL-001B-2D-01 v0.3.0 implemented; motion 6/6 and prior core 12/12 PASS, static art rendered, device animation and comparison pending. No final choice, 3D remains available. [Report](../experiments/IVL-001/IVL-001B-2D-01-report.md).

## GPU 2D candidate checkpoint
Owner reports heavy Canvas 2D animation and ordinary art. New v0.3.1 candidate: planar GPU mesh, original generated artwork, 1 draw, 17/17 unit tests, native draw PASS; device performance and art review pending. [Report](../experiments/IVL-001/IVL-001B-2D-02-report.md).

## Cartoon alternative checkpoint
v0.3.1 FAVORABLE_OWNER_FEEDBACK / PRESERVED. Owner requested a separate cartoon candidate. v0.3.2 implemented; 17/17 unit tests and native draw PASS, art and browser review pending. [Report](../experiments/IVL-001/IVL-001B-2D-03-report.md).

## Owner artwork decision
C03 cartoon artwork v0.3.2 APPROVED; C02 natural artwork v0.3.1 preserved per owner instruction. Motion/runtime on owner device not yet confirmed for C03. Next proposed step: owner runtime verification, then integration with shared XY simulation. No engine selection or final game acceptance.

## EXP checkpoint
Owner approved contextual expression design; EXP-01 documented. EXP-02 art board for fear, anger, courage, initiative, determination and achievement joy is the next visual study. No runtime implementation or changes to approved C03. [Specification](../design/IVL-001B-EXP-expression-spec-v0.1.md).

## Expression prototype checkpoint
Owner favorably reviewed concept sheet. EXP-01 v0.4.0 prototype implements aligned face patches, smooth pose weights, manual/event controls and optional body wave rate. 11/11 lab, 12/12 core regression; native draw 8/8 PASS. No independent facial rig, browser test or gameplay integration. [Report](../experiments/IVL-001/IVL-001B-EXP-01-report.md).

## Far-eye correction
Owner confirmed display in Firefox but reported overlapping far eye. Six patch masks corrected in v0.4.1; 6/6 mask checks, 11/11 lab tests, 8/8 native draws. Device retest pending. Original artwork unchanged. [Report](../experiments/IVL-001/IVL-001B-EXP-01-eye-fix.md).

## Eye rig proof of concept
v0.4.2 neutral-only independent eyes implemented, default original unchanged. 28/28 unit/regression checks and 13 native draws PASS. Art/device review pending; v0.4.1 device correction not explicitly confirmed. [Report](../experiments/IVL-001/IVL-001B-EXP-EYES-01-report.md).

## Stable eye checkpoint
v0.4.2 device render observed; far eye distortion reported in fear/anger with independent rig off. v0.4.3 preserves original far eye, provisional asymmetry tradeoff; 6 mask + 3 blend checks, 28 unit/regression checks and 13 native draws PASS. Owner retest pending. [Report](../experiments/IVL-001/IVL-001B-EXP-EYES-02-report.md).

## Coherent face checkpoint
v0.4.3 frozen-eye approach rejected by owner. v0.4.4 reconstructs coherent complete face tiles from source art, allows small head silhouette changes, retains neutral rig as optional. 6 source-fidelity, 28 unit/regression and 13 native draws PASS. Owner visual retest pending. [Report](../experiments/IVL-001/IVL-001B-EXP-EYES-03-report.md).

## Integration checkpoint
v0.4.4 far-eye correction provisionally accepted by owner. IVL-001B-INT-01 v0.5.0 implemented locally, 36 unit tests and 16 native draw cases PASS. Browser acceptance pending; scene diagnostic only. [Report](../experiments/IVL-001/IVL-001B-INT-01-report.md).

## Attentive swimming checkpoint
Owner praised integration; diagnostic data show ~60 FPS mean and two collectibles collected. v0.5.1 normal forward gaze and achievement eye contact candidate, 36/36 tests and native draw checks passed, device/art review pending. [Report](../experiments/IVL-001/IVL-001B-INT-02-report.md).

## Forward gaze refinement
v0.5.1 device diagnostic near 60 FPS, 2/2 treasures; owner reports residual viewer-directed gaze. v0.5.2 targeted eye art rework, 36 unit and 16 native draw cases PASS, visual/device retest pending. [Report](../experiments/IVL-001/IVL-001B-INT-03-report.md).

## Integration reference acceptance
2026-12-12: owner reports improved gaze and accepts v0.5.2. Device runtime observed in Firefox; 2/2 treasures, 2044 frame intervals, mean 59.41 FPS, P95 18 ms, P99 22 ms, one 91 ms frame, 0.0167 s dropped simulation. Diagnostic only, not controlled benchmark. Forward-gaze refinement closed for this stage; remaining facial rig and environment work open. Next proposed IVL-001C visual direction; no implementation authorization inferred.

## Environment concept checkpoint
IVL-001C-01 concept keyframe created; owner review pending. No environment code, art acceptance or performance claim. [Reference](../design/IVL-001C-01-turquoise-sanctuary-concept-v0.1.md).

## Environment architecture checkpoint
Owner accepted KF01 aesthetic direction for this stage. IVL-001C-02 accepted; IVL-001C-03 draft architecture specifies layers, rendering, budgets and verification. C-04 not started. v0.5.2 unchanged. [Architecture](../design/IVL-001C-03-environment-architecture-v0.1.md).

## Water laboratory checkpoint
Owner approved environment architecture. C-04 v0.6.0 procedural water/light lab implemented; 5 unit + 36 baseline regression checks and 12 native draws passed. Browser navigation blocked before load; device/art/performance review pending. v0.5.2 unchanged. [Report](../experiments/IVL-001/IVL-001C-04-report.md).

## Marine asset checkpoint
C-04 qualitative owner acceptance and device trial reported; no measured diagnostic supplied. C-05A six separate art assets and atlas prepared; static review pending, no runtime environment integration. [Report](../experiments/IVL-001/IVL-001C-05A-report.md).

## Marine assets batch II
C-05A favorable owner feedback; C-05B v0.6.2 six assets prepared and static composition inspected. Six asset checks and opening check PASS; no browser or integration test. [Report](../experiments/IVL-001/IVL-001C-05B-report.md).

## Treasure art checkpoint
C-05B favorable owner feedback. C-05C1 six treasure sprites and compact atlas verified, static review pending. Two unsuitable artifact posters rejected. C-05C2 pending; no runtime integration. [Report](../experiments/IVL-001/IVL-001C-05C1-report.md).

## Shell and relic checkpoint
C-05C1 favorable feedback; C-05C2 six sprites and atlas prepared, static preview inspected. Two unsuitable poster attempts rejected. No animation or runtime integration. [Report](../experiments/IVL-001/IVL-001C-05C2-report.md).

## Marine fauna checkpoint
C-05C2 favorable owner feedback; C-05D six sprites and atlas verified, static preview inspected. 30 cumulative art assets, no new runtime integration. Proposed initial library freeze and C-06 motion labs. [Report](../experiments/IVL-001/IVL-001C-05D-report.md).

## Organic motion checkpoint
C-05D favorable owner feedback; initial 30-asset library frozen for experiments. C-06A v0.7.0 implemented locally, 13 unit + 36 regression checks and 5 native frames PASS. Browser navigation blocked; no device benchmark or gameplay integration. [Report](../experiments/IVL-001/IVL-001C-06A-report.md).
