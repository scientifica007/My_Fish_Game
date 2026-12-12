# My_Fish_Game — AQUORA

**Discover. Evolve. Explore.**

مشروع لعبة مغامرة واستكشاف بحرية ثنائية الأبعاد بعمق بصري 2.5D، تتمحور حول سمكة تستكشف المحيط وتتطور وتتفاعل مع التيارات وتجمع الكنوز وتتجاوز الأخطار.

## حالة المشروع — 2026-12-11

- MFG-01: السيناريو المفاهيمي v0.2 — APPROVED (اعتماد صاحب المشروع).
- MFG-02: تنقيح السيناريو — COMPLETE.
- MFG-03: المرجعية الفنية مسودة؛ الدراسات السابقة REWORK_REQUIRED.
- MFG-03D / IVL-001: دراسة الجدوى والتصميم الهندسي موثقان؛ IVL-001A نواة تشخيصية منفذة، 12/12 اختبار وحدات، نجح اختبار التشغيل والعرض والتصدير في Firefox؛ بقية الاختبارات التفصيلية غير مؤكدة.
- MFG-04 / MFG-05: التصميم الوظيفي والهندسة النهائية — NOT_STARTED.
- الهندسة النهائية واللعبة الكاملة — NOT_STARTED؛ المختبر IVL-001A منفذ جزئيًا.
- AQUORA اسم فني مؤقت؛ لم يُتحقق من توافره التجاري.

## المرجعيات

| الوثيقة | الغرض |
|---|---|
| [Game Concept v0.2](docs/design/MFG-01-game-concept-v0.2.md) | السيناريو المعتمد |
| [Concept Review](docs/design/MFG-02-concept-review.md) | النقد والتنقيح وسجل القرارات |
| [Quality and Vertical Slice](docs/quality/MFG-quality-baseline.md) | أهداف الجودة وفرضيات النموذج الأول |
| [Roadmap](docs/project/MFG-roadmap.md) | مراحل المشروع وبوابات الاعتماد |
| [Art Direction](docs/design/MFG-03-art-direction-v0.1.md) | المرجعية الفنية ومسائل إعادة التصميم |
| [Visual Feasibility](docs/research/MFG-03D-visual-feasibility-v0.1.md) | دراسة الجدوى النظرية |
| [IVL Architecture](docs/architecture/IVL-001-architecture-v0.1.md) | هندسة المختبر التجريبي |
| [IVL Protocol](docs/quality/IVL-001-test-protocol-v0.1.md) | بروتوكول القياس والقبول |
| [Current checkpoint](docs/project/MFG-03D-IVL-status.md) | الحالة الحالية والخطوة التالية |

الوثائق مرجعية تصميمية وليست ادعاءً بوجود لعبة قابلة للتشغيل. لا يتم الانتقال إلى البناء قبل تصميم الهندسة واعتمادها. التوسع تدريجي وفق نتائج التجريب.

## IVL-001A — diagnostic foundation
[Local run instructions](lab/ivl-001/README.md) · [Evidence and deviations](docs/experiments/IVL-001/IVL-001A-report.md). Temporary native WebGL2 placeholder; Firefox device smoke PASS; no art or formal benchmark acceptance.

[Owner device smoke R01](docs/experiments/IVL-001/IVL-001A-owner-smoke-R01.md)

## IVL-001B-01 — Character Studio
[Source and run instructions](lab/ivl-001b/README.md) · [Report](docs/experiments/IVL-001/IVL-001B-01-report.md). Original procedural 3D candidate; mesh tests 5/5 PASS, core regression 12/12 PASS; browser and visual acceptance pending.

## IVL-001B-02 — refinement
[Comparison studio](lab/ivl-001b-r02/README.md) · [Report](docs/experiments/IVL-001/IVL-001B-02-report.md). Favorable initial owner feedback on B-01; B-02 comparison pending. Original preserved.

B-02 v0.2.1 Firefox link failure reproduced; v0.2.2 native GLES link PASS, device retest pending. [Hotfix report](docs/experiments/IVL-001/IVL-001B-02-hotfix.md).

B-02 v0.2.2 owner runtime PASS; fin translucency praised, smiling mouth rejected. v0.2.3 removes only the added mouth shading cue; native compile/link PASS, visual review pending. [Refinement report](docs/experiments/IVL-001/IVL-001B-02-neutral-face.md).

## IVL-001B-2D-01 — parallel 2D character experiment
[Source and instructions](lab/ivl-001b-2d/README.md) · [Experiment report](docs/experiments/IVL-001/IVL-001B-2D-01-report.md). 3D retained; 2D candidate implemented, motion tests 6/6 PASS, browser and art review pending.

## IVL-001B-2D-02
[GPU 2D experiment report](docs/experiments/IVL-001/IVL-001B-2D-02-report.md). v0.3.0 owner feedback requires rework; new candidate and local package prepared, native draw verified, device review pending.

## IVL-001B-2D-03 — Cartoon alternative
Owner positively evaluated v0.3.1; preserved. [Cartoon candidate](lab/ivl-001b-2d-cartoon/README.md) · [Report](docs/experiments/IVL-001/IVL-001B-2D-03-report.md). Same GPU renderer, new artwork, owner review pending.

## Owner artwork approval
IVL-001B-2D-03 v0.3.2 artwork APPROVED by owner; animated browser acceptance remains pending. v0.3.1 natural alternative PRESERVED. Proposed default protagonist: C03, not yet finalized. See [decision record](docs/design/IVL-001B-character-approval.md).

## Expressive character study
[Expression specification v0.1](docs/design/IVL-001B-EXP-expression-spec-v0.1.md). Owner approved exploration; concept board and runtime still require review. Approved C03 and preserved C02 unchanged.

## Expression laboratory v0.4.0
[Lab](lab/ivl-001b-expressions/README.md) · [Report](docs/experiments/IVL-001/IVL-001B-EXP-01-report.md). Six face patches, event simulation and blending; 23/23 unit/regression checks and native draw PASS; device and artistic review pending. Full binary art in local ZIP.

EXP-01 v0.4.1: far-eye compositing defect corrected; [report](docs/experiments/IVL-001/IVL-001B-EXP-01-eye-fix.md). Device retest pending.

## Independent eye experiment v0.4.2
[Lab](lab/ivl-001b-eyes/README.md) · [Report](docs/experiments/IVL-001/IVL-001B-EXP-EYES-01-report.md). Neutral-only opt-in gaze/blink rig, art and device review pending. Prior versions preserved.

## Stable far-eye repair v0.4.3
[Lab](lab/ivl-001b-eyes-r02/README.md) · [Report](docs/experiments/IVL-001/IVL-001B-EXP-EYES-02-report.md). Original far eye preserved in six expression patches, device retest pending.

## Coherent face repair v0.4.4
[Lab](lab/ivl-001b-eyes-r03/README.md) · [Report](docs/experiments/IVL-001/IVL-001B-EXP-EYES-03-report.md). Frozen far eye rejected; both eyes express each pose again. Device retest pending.

## Character integration v0.5.0
[Integration report](docs/experiments/IVL-001/IVL-001B-INT-01-report.md). Owner provisionally accepted v0.4.4 far-eye correction and authorized integration. Local complete prototype, 36 unit tests and 16 native draws PASS; browser review pending.

## Attentive swimming v0.5.1
[Report](docs/experiments/IVL-001/IVL-001B-INT-02-report.md). v0.5.0 owner runtime observed; forward-looking ordinary smile and original player-facing celebration added. Device retest pending.

## Clearer forward gaze v0.5.2
[Report](docs/experiments/IVL-001/IVL-001B-INT-03-report.md) · [Lab](lab/ivl-001b-integration-r03/README.md). v0.5.1 gaze not fully accepted; normal eye interiors reconstructed, previous assets preserved. Device review pending.

### Owner acceptance of v0.5.2
Forward gaze accepted for the current stage. Firefox device diagnostic: 2/2 treasures, mean 59.41 FPS, P95 18 ms; one 91 ms frame. Preserve v0.5.2 as integration reference; next proposed stage IVL-001C environment design, not started.

## Turquoise Sanctuary — first environment concept
[IVL-001C-01 concept reference](docs/design/IVL-001C-01-turquoise-sanctuary-concept-v0.1.md). Static concept keyframe created following owner authorization; review pending. v0.5.2 remains unchanged.

## Turquoise Sanctuary architecture
Owner accepted KF01 art direction. [Environment architecture v0.1](docs/design/IVL-001C-03-environment-architecture-v0.1.md). IVL-001C-02 accepted; C-03 design draft awaiting review; no environment runtime changes.

## Water and lighting v0.6.0
[Lab](lab/ivl-001c-water/README.md) · [Report](docs/experiments/IVL-001/IVL-001C-04-report.md). Architecture accepted; isolated procedural shader study implemented, 5 new tests and 36 regression tests PASS, 12 native draws PASS. Browser review pending.

## Marine art assets v0.6.1
[Batch 1 report](docs/experiments/IVL-001/IVL-001C-05A-report.md) · [Asset metadata](lab/ivl-001c-marine-art/manifest.json). Owner liked water lab; six transparent assets and a 6 MiB decoded atlas prepared, visual review pending.

## Marine assets batch II v0.6.2
[Report](docs/experiments/IVL-001/IVL-001C-05B-report.md) · [Manifest](lab/ivl-001c-marine-art-r02/manifest.json). Favorable feedback on batch I; six additional assets, 12 total, new atlas verified. Review pending.

## Treasure art v0.6.3
[Report](docs/experiments/IVL-001/IVL-001C-05C1-report.md) · [Manifest](lab/ivl-001c-treasures/manifest.json). C-05B favorable feedback; six treasures, 18 cumulative assets; C-05C2 relics pending.

## Shells and relics v0.6.4
[Report](docs/experiments/IVL-001/IVL-001C-05C2-report.md) · [Manifest](lab/ivl-001c-relics/manifest.json). Six additional sprites, 24 cumulative; art review pending.

## Marine fauna v0.6.5
[Report](docs/experiments/IVL-001/IVL-001C-05D-report.md) · [Manifest](lab/ivl-001c-fauna/manifest.json). Six additional fauna sprites; 30 cumulative. Initial library review pending; motion labs next.

## Organic motion v0.7.0
[Report](docs/experiments/IVL-001/IVL-001C-06A-report.md). 27 instances, 9 draws, 13 lab + 36 baseline tests and 5 native frames PASS. Full runnable lab in local ZIP; browser review pending.
