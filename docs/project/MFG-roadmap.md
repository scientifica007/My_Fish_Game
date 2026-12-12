# MFG — Project roadmap

تاريخ المرجعية: 2026-12-11

| المرحلة | المخرج | الحالة |
|---|---|---|
| MFG-01 | التصور الإبداعي v0.2 | APPROVED |
| MFG-02 | المراجعة والتنقيح | COMPLETE |
| MFG-03 | المرجعية الفنية: الألوان والرسومات والحركة | DRAFT / REWORK_REQUIRED |
| MFG-03D | دراسة التميز البصري والجدوى | IN_PROGRESS |
| IVL-001 | المختبر الجمالي التفاعلي (هندسة تجريبية قبل GDD الكامل) | IVL-001A device smoke PASS; IVL-001B-01 favorable initial feedback; B-02 refinement review pending |
| MFG-04 | Game Design Document (GDD) | NOT_STARTED |
| MFG-05 | Game Architecture Document (GAD) | NOT_STARTED |
| MFG-06 | النموذج الحركي للسمكة | NOT_STARTED |
| MFG-07 | مختبر البيئة البحرية | NOT_STARTED |
| MFG-08 | Vertical Slice 01 — نموذج متكامل | NOT_STARTED |
| MFG-09 | التقييم والتحسين | NOT_STARTED |
| MFG-10 | توسيع العالم تدريجيًا | NOT_STARTED |
| MFG-11 | Alpha / Beta | NOT_STARTED |
| MFG-12 | الإصدار المستقر 1.0.0 | NOT_STARTED |

## تحديث المسار — 2026-12-11
رفض صاحب المشروع الجودة البصرية للدراسات المتجهية السابقة، ووافق على دراسة الجدوى ثم التصميم المصغر للمختبر. يسبق IVL-001 التصميم الوظيفي والهندسة النهائية لتقليل المخاطر الفنية. انظر [الحالة الحالية](MFG-03D-IVL-status.md). السيناريو v0.2 لم يتغير.

## منهج العمل
1. اعتماد السيناريو (تم).
2. إعداد التصميم الفني والوظيفي وتحديد السلوك والقواعد والواجهات ومعايير القبول.
3. إعداد الهندسة البرمجية والرسومية واختيار المحرك وفق قيود الأداء وقابلية الصيانة؛ الاعتماد قبل البرمجة.
4. بناء نموذج حركي ومختبر بصري ثم دمجهما في مرحلة متكاملة.
5. التجريب الفعلي والتقييم والتحسين بدورات PDCA.
6. توسيع المحتوى بعد تحقق شروط جودة النموذج، لا قبله.

## القرارات المفتوحة
- الاسم النهائي وفحص توافره.
- المحرك والمنصة النهائية وأدوات إنتاج الأصول؛ متصفح الحاسوب منصة أولية مقترحة، واللعب دون اتصال هدف مقترح.
- المقاسات والخرائط، منحنيات الحركة والفيزياء، قيم الصحة والاقتصاد، الضوابط التفصيلية للوحة المفاتيح، وإمكانات الوصول.
- الاختبارات المعيارية للأداء والجمال والتحكم.
- الترخيص ومصادر الأصول وحقوق استخدامها.

## إدارة المرجعية
تُفصل القرارات المعتمدة عن الفرضيات. تُوثق التغييرات في إصدار لاحق مع السبب والأثر والاعتماد. لا تعد نتائج غير مجربة إنجازًا. لا تبدأ المرحلة التالية أو الكتابة البرمجية قبل الإذن المناسب من صاحب المشروع.

## Parallel character study
IVL-001B-2D-01: Canvas 2D character candidate alongside 3D; device review and comparison pending before integration. Concept v0.2 unchanged.

## تحديث مسار البيئة البحرية
IVL-001B-INT-03 v0.5.2: accepted for current stage. IVL-001C-01: concept keyframe created, review pending. IVL-001C-02: critique/refine/approve before layer engineering. Environment runtime not started. [Reference](../design/IVL-001C-01-turquoise-sanctuary-concept-v0.1.md).

## تحديث هندسة البيئة البحرية
IVL-001C-02: owner accepted visual direction. C-03 architecture draft documented; C-04 water/light lab pending architecture approval. [Architecture](../design/IVL-001C-03-environment-architecture-v0.1.md). No runtime change.

## تحديث مختبر المياه
IVL-001C-03 accepted for experimentation; C-04 v0.6.0 isolated lab implemented and native draw verified. Owner review pending before C-05. No playable environment integration.

## تحديث الأصول الفنية البحرية
C-04 owner accepted qualitative result. C-05A first six assets prepared, review pending. C-05 remains in progress; C-06 animation and C-07 integration not started. [Report](../experiments/IVL-001/IVL-001C-05A-report.md).

## Marine asset diversification
C-05A favorable owner feedback; C-05B six further assets prepared, review pending. C-05C collectibles and artifacts proposed next. Animation and integration remain open.

## Treasure and artifact split
C-05C1 treasure sprites prepared (v0.6.3); C-05C2 shells and relics pending. C-05B favorable feedback recorded. [Report](../experiments/IVL-001/IVL-001C-05C1-report.md).

## Shell and relic completion
C-05C2 v0.6.4 assets prepared; review pending. C-05D marine fauna next; then animation and integration. [Report](../experiments/IVL-001/IVL-001C-05C2-report.md).

## Initial marine fauna batch
C-05D v0.6.5 art prepared; owner review pending. Initial library has 30 sprites; proposed freeze before C-06A vegetation/collectible motion and C-06B creature motion. Predators deferred to hazard design. [Report](../experiments/IVL-001/IVL-001C-05D-report.md).

## Environmental animation
C-06A vegetation/treasure motion lab implemented, device review pending. C-06B fauna motion next; C-07 integration remains open. [Report](../experiments/IVL-001/IVL-001C-06A-report.md).
