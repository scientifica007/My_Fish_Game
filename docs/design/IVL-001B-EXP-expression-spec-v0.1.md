# IVL-001B-EXP — Expressive Character Specification v0.1
2026-12-12 | DESIGN_APPROVED_FOR_EXPLORATION / ART_VARIANTS_PENDING_REVIEW
Owner approved exploring contextual expressions after approving C03 artwork. C03 v0.3.2 and C02 v0.3.1 remain immutable; no source or texture replacement. Reference C03 fish.webp SHA-256 b5c0c523e7d2f9abefab9f2d49aa60701130c9f1a3604980b8a39ba102d735f7. Approved base: orange clownfish, three white bands with dark borders, luminous cyan fin rims, warm brown eyes with white sclerae, expressive brows, human-like smile, right-facing three-quarter silhouette. Preserve exact proportions, palette, scale/fin detail, perspective and identity in all variants.

## Expression catalogue
| ID | Expression | Visual cue | Context |
|---|---|---|---|
| EM01 | Happiness | relaxed bright eyes, familiar smile | ordinary safe swim |
| EM02 | Curiosity | asymmetric raised brow, attentive gaze | cave or novel object |
| EM03 | Surprise | wide eyes, rounded mouth | unexpected discovery |
| EM04 | Fear | raised inner brows, tense open mouth | nearby threat |
| EM05 | Anger | lowered inward brows, compressed mouth | frustration/obstruction, no attack implication |
| EM06 | Courage | slight residual concern, steady confident gaze | voluntary progress near threat |
| EM07 | Bold initiative | forward gaze, confident lively smile | deliberate dash/approach |
| EM08 | Determination | focused eyes, firm mouth | strong current or renewed attempt |
| EM09 | Concentration | steady gaze, neutral mouth | precision maneuver |
| EM10 | Achievement joy | bright eyes, broad joyful smile | rare treasure or level completion |
| EM11 | Sadness | raised inner brows, soft downturned mouth | loss |
| EM12 | Frustration | lowered lids, asymmetric tension | repeated failure |
| EM13 | Fatigue | half-lidded eyes, relaxed mouth | low stamina |
| EM14 | Relief | soft eyes, gentle smile | threat cleared |
| EM15 | Confidence | composed gaze and smile | new ability |
| EM16 | Calm | relaxed eyelids, subtle smile | safe idle |
| EM17 | Pain | momentary squint and tension | collision |
| EM18 | Anticipation | fixed gaze and slight tension | awaiting event |

First art board: six distinct states (fear, anger, courage, bold initiative, determination, achievement joy); compare with the unchanged approved baseline. Other expressions follow after review. Concept art is not an atlas or runtime proof. No need for violent or ugly exaggeration.

## Runtime principles (proposed, not implemented)
Events and context drive expression; player input remains authoritative. Separate functional simulation from expressive state. Distinguish fear from courage (fear plus voluntary advance), determination from anger (goal persistence vs frustration), achievement from ordinary happiness. Event priority, hold duration, hysteresis and cooldown prevent flicker. Smooth blend with E_next = target + (E_current-target)*exp(-dt/tau); use compatible pose weights, not arbitrary additive facial shapes. Visual attention uses distance, importance, danger and novelty with gaze bounds and stable target switching. No gaze cue for secrets that should remain hidden. Idle blinks and gill motion optional; no music. Body language cosmetic, no involuntary movement or control penalty. Celebration must not obscure hazards.

## Art/engineering increments
EXP-01 reference (this document); EXP-02 six-pose visual board; EXP-03 owner review; EXP-04 separate face art or aligned expression patches with clean base and fixed landmarks; EXP-05 expression transition logic; EXP-06 gaze/blink; EXP-07 body language; EXP-08 GPU lab with manual state, intensity, target gaze, event presets, mixed expressions, neutral comparison; EXP-09 visual/device verification; EXP-10 integration. Preserve C03 original as fallback. Use a texture atlas and batched GPU draws when feasible, not hundreds of Canvas strips. A painted pose sheet is not a rig. Avoid overpainting existing facial features without reconstructing the underlying face. No performance claim until measured.

## Proposed rubric
Beauty 20, emotion clarity 15, identity preservation 15, transitions 15, eyes 10, face/body harmony 10, event fit 10, performance 5 (100 total). Freeze anchors and thresholds before testing. Gates: identity preserved, expressive distinction, no distracting transitions or input interference, owner review, measured performance. No scores yet. Static board does not establish animation or performance.

## Status
EXP-01 documented; EXP-02 visual generation/review is next; runtime implementation NOT_STARTED. C03 device animation acceptance still pending from earlier phase. No engine change, deployment or gameplay integration.
