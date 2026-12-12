# IVL-001C-01 — The Turquoise Sanctuary / الملاذ الفيروزي
2026-12-12 | CONCEPT_KEYFRAME_CREATED / OWNER_REVIEW_PENDING

## Scope
Owner accepted v0.5.2 as current-stage integration reference and authorized the initial environment concept study. Preserve all previous code and art. This increment produces a static environment keyframe and design reference only; no environment renderer, new level, physics, gameplay, engine selection or deployment.

## Concept provenance
ID AQUORA-C01-KF01. AI-generated original concept study, PNG 1672 × 941, 2,965,187 bytes. SHA-256: 3e1cabe96e1cb353e9f390fb93e6ed4981e0a822e2a3ef98f50a33e949156d36. The image is delivered in chat; binary is not mirrored to GitHub. The fish in the generated illustration is an illustrative approximation, not the exact approved runtime asset. Existing v0.5.2 texture and behavior remain the reference.

## Artistic requirements proposed for review
Cinematic stylized underwater setting with coherent turquoise/blue/emerald water, warm coral accents and restrained luminous highlights. Clear swimming corridor, readable silhouettes and treasures; detailed edges and foreground framing must not obstruct the play plane. Light and distance govern contrast and saturation. Avoid decorative clutter, flickering caustics and excessive particles. No music. The still keyframe is not evidence of movement quality, playability or performance.

## Engineering direction for the next design increment (not implemented)
Separate sky/water, far reef, middle reef, traversable play plane, foreground, particles and lighting into independently controllable assets. Do not use the entire keyframe as a single scrolling background or crop it into repeated tiles. Produce clean plates without character, baked UI or text, and separate coral/rock/plant/treasure silhouettes. Plan parallax, locally coherent plant and particle movement, screen-space lighting, occlusion and camera behavior. Maintain readable collectible and hazard cues. Preserve established v0.5.2 controls, expressions and physics; no environmental force/collision change without separate review. GPU batching and texture budgets to be defined before implementation.

## Proposed review gates
Owner approves art direction and required adjustments first. Then define layer geometry, color/contrast hierarchy, actual game-scale character visibility, tile continuity, motion, resource budgets and measurable tests. Compare future performance with v0.5.2 on the same device, viewport and controlled route; ~60 FPS target, not a demonstrated result. No numerical scores or acceptance claimed.

## Next step
IVL-001C-02: critique and refine reference; freeze approved artistic direction before layer engineering. No new runtime implementation in this commit.

## Owner acceptance — 2026-12-12
"أوافق، المستوى الجمالي مقبول". KF01 visual direction accepted for current stage. This closes IVL-001C-02; not a runtime acceptance or final art score. See [environment architecture draft](IVL-001C-03-environment-architecture-v0.1.md). Original concept file and historical record retained.
