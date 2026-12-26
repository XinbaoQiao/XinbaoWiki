---
type: Research topic
title: Trustworthy AI
description: >-
  How to test the effects of data removal, uneven errors across groups and
  advice from other models.
tags:
  - en
  - research
  - topic
  - research-topic
timestamp: '2026-05-05T20:55:21+08:00'
modified: '2026-12-26T12:02:04.300Z'
content_hash: 'sha256:f4d95e4866947d32cc3a0b863312d9c4b2282df5bf14912986241254ac75b4fa'
reviewed_at: '2026-12-26T12:02:47.133Z'
review_due: '2027-06-24'
language: en
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-26T12:02:47.133Z'
  reviewDue: '2027-06-24'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Trustworthy_AI'
  chunking: markdown-heading-v1
source_ids: []
source_path: wiki/Trustworthy_AI.md
---
A model may keep the same overall accuracy after an update even if it makes more mistakes for one group. Two language models may agree because both are right, or because one copied the other’s error. **Trustworthy AI** asks which observations can distinguish these outcomes.

## Training data and model updates

A change in average performance can hide a shift in who benefits. Qiao’s work on [sample reweighting](./Soft_Weighted_Machine_Unlearning.md) examines how a change in individual training weights affects [fairness and robustness](./Fairness_and_Robustness.md). For [machine unlearning](./Machine_Unlearning.md), the reference is a model trained without the records in question. [A certificate](./Certified_Data_Removal.md) makes the assumptions and tolerance of that comparison explicit.

## Evidence behind an answer

1. **[Language model reliability](./LLM_Reliability.md)** Would the model still infer a pattern if the observations were random? Would it keep a correct answer if a peer offered a convincing but faulty explanation?

[Interpretability](./Interpretability.md) asks which features or examples help explain a prediction. The explanation provides a hypothesis that can be checked by changing the inputs or the training data.

## Related research

- [Research overview](./Research.md)
- [Synthetic data and model collapse](./Synthetic_Data_and_Model_Collapse.md)
- [Collaborative evaluation](./Collaborative_Evaluation.md)
