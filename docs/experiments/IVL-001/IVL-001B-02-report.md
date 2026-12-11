# IVL-001B-02 — Character refinement v0.2.1

Date: 2026-12-11 | CANDIDATE_REFINED / TESTS_PASS / DEVICE_REVIEW_PENDING

## Owner evidence and decision
Owner reports that Candidate 01 is beautiful, motion is fluid, and adjustment of multiple parameters is very good; welcomes further refinement. Record FAVORABLE_INITIAL_OWNER_FEEDBACK, not final art approval. No numerical score or benchmark inferred. Preserve Candidate 01 and IVL-001A unchanged.

## Changes
Separate lab/ivl-001b-r02. Same original 35,024-triangle mesh and palettes. Comparison selector switches original single-pass shader path and refined mode with shared controls and phase. Root-relative displacement for caudal/pectoral fins (u) and dorsal/anal fins (v), keeping the additional flex term zero at roots. Mouth shading cue, subtle scale arcs, more translucent distal membranes with rays. Opaque pass first, blended fin pass second, depth-tested without transparent depth writes. Same mesh submitted twice; 70,048 triangle submissions in refined mode (35,024 original). Unsorted transparent overlap and approximate normals remain risks; neither full PBR nor production transparency. Original comparison path retains baseline appearance as intended, not pixel-equivalence proven. No shape/rig or environment change, no gameplay integration.

## Verification
Node v22.16.0: mesh 5/5 PASS, unchanged IVL-001A regression 12/12 PASS, studio.mjs syntax PASS. These tests do not exercise shaders. Chromium automated browser navigation blocked by administrator before page load; shader compile/runtime/visual/performance NOT_TESTED on this revision. No attempt to bypass policy. Owner device review requested. No final approval; no claims of visual or performance superiority until comparison.

## Delivery
AQUORA-IVL-001B-02-v0.2.1.zip, 10501 bytes, SHA-256 347c828209296f9d735f1d8c41962c566f68ce48de4cc1e7c36bbcf17bd8de4f. ZIP integrity PASS. Local run on port 8767. Pause and compare both variants at same phase, orbit and inspect attachments/overlap/scale/mouth. Retain preferred baseline if refined mode is worse; integrate only after owner review. No deployment.
