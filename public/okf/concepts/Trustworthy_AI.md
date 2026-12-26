---
type: Research area
title: Trustworthy AI
description: >-
  Evidence behind model decisions, differences in group errors and stability
  under changing conditions.
tags:
  - en
  - research
  - area
  - research-area
timestamp: '2026-05-05T20:55:21+08:00'
modified: '2026-12-26T13:35:38.638Z'
content_hash: 'sha256:2c8eb764a9d2c1e5861b1cbf3226ebc3cbfd440fab6ffe7b954aeb62cf4e55ae'
reviewed_at: '2026-12-26T13:35:40.380Z'
review_due: '2027-06-24'
language: en
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-26T13:35:40.380Z'
  reviewDue: '2027-06-24'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Trustworthy_AI'
  chunking: markdown-heading-v1
source_ids: []
source_path: wiki/Trustworthy_AI.md
---
**Trustworthy AI** studies when a model’s decisions hold up under scrutiny. A system can perform well on average and still fail the people who depend on it most. A model can also give a correct answer for reasons that will not carry over to a new case.

## Research questions

1. **[Language model reliability](./LLM_Reliability.md)** When should new evidence change a model’s answer? What separates an inference grounded in observations from a pattern perceived by chance?
2. **[Fairness and robustness](./Fairness_and_Robustness.md)** Who is most affected by an error, and how does performance change when data, labels or operating conditions shift?

## Testing an explanation

[Interpretability](./Interpretability.md) can suggest which evidence a model used. One way to test that account is to vary the proposed evidence while keeping other features as similar as possible. For a claim about data deletion, the reference is a model trained without the record. [A removal certificate](./Certified_Data_Removal.md) specifies the conditions and tolerance of that comparison.

## Representative research

Qiao and his coauthors compared judgments made from [random observations](./Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models.md) with human judgments. In a separate study, [EviCon](./EviCon.md) measured how often peer advice corrected a wrong answer or displaced a correct one. Work on [sample reweighting](./Soft_Weighted_Machine_Unlearning.md) examined how an intervention in training affects group disparities and robustness.

## See also

- [Machine unlearning](./Machine_Unlearning.md)
- [Data selection](./Data_Selection.md)
- [Research projects](./Projects.md)
