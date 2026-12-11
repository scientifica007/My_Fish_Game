# IVL-001B-2D-03 — Cartoon alternative v0.3.2
Status: CANDIDATE_IMPLEMENTED / NATIVE_DRAW_PASS / OWNER_REVIEW_PENDING

## Owner decision
v0.3.1 received positive feedback and must be preserved. Owner explicitly requested a cartoon alternative with human-like eyes (visible white sclerae) and a human smile. This is a parallel artistic experiment, not a retroactive reversal of the natural-character direction or a final character decision. Existing v0.3.1 source and local package unchanged; prior candidates retained.

## Implementation
New original generated transparent artwork, resampled to 1400x700 WebP. Same byte-identical studio.mjs, mesh.mjs and mesh.test.mjs as v0.3.1. New HTML labels and separate directory. One planar GPU draw, 1625 vertices, 3072 triangles. Face is painted, not animated independently. No new gameplay, music, deployment or engine choice.

## Executed tests
Node 22.16.0 syntax PASS, mesh 5/5, core regression 12/12. Mesa EGL 1.5 / GLES 3.2 llvmpipe: vertex compile, fragment compile, link PASS; actual texture rendered in rest, normal and reversed/max-amplitude poses. Nontransparent pixel counts 10496, 10348, 9891; GL errors zero and transparent corner confirmed. No Firefox runtime or device FPS claim.

## Delivery and preservation
AQUORA-IVL-001B-2D-03-v0.3.2.zip, 221908 bytes, SHA-256 fa3340101cc61a2304e19043d52131768277bc27280eb9733b0417ef0ef36e02. ZIP integrity PASS. fish.webp SHA-256 b5c0c523e7d2f9abefab9f2d49aa60701130c9f1a3604980b8a39ba102d735f7. Port 8772. Source synchronized; binary texture and local test harness/logs are in the complete ZIP, not GitHub. Prior v0.3.1 ZIP SHA-256 reverified: 2e7819d741156ae56cb0720c3c774f574fd684d71bdc50555dd1fead36ac0385; texture ca6d2f8197c4da9c09a2a6c004a77ce373740736a152820d714f5b78df0dd464. Compare the two under matched controls; owner review remains open.

## Subsequent owner decision
The owner explicitly approved the displayed cartoon artwork ("هذه جميلة جدا، أوافق عليها"). Static artwork approval is confirmed. No inference of browser motion, device performance, or final character rig approval. See [decision](../../design/IVL-001B-character-approval.md). Both release archive hashes reverified and cartoon ZIP CRC passed. No source or artwork modifications in this checkpoint.
