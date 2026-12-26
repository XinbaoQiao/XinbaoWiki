---
type: Research concept
title: Influence Functions
description: Methods for estimating how training examples affect learned models.
tags:
  - en
  - research
  - concept
  - research-concept
timestamp: '2026-05-05T19:52:29+08:00'
modified: '2026-12-26T12:02:04.259Z'
content_hash: 'sha256:e91dd560852fd1b135ce160227703b195f25bac86806764ada04278e699b1e03'
reviewed_at: '2026-12-26T12:02:47.133Z'
review_due: '2027-06-24'
language: en
lifecycle:
  status: active
  confidence: 0.8
  review: periodic or when linked evidence changes
  retention: semantic memory with quality warnings
  reviewedAt: '2026-12-26T12:02:47.133Z'
  reviewDue: '2027-06-24'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Influence_Functions'
  chunking: markdown-heading-v1
source_ids: []
source_path: wiki/Influence_Functions.md
---
**Influence Functions** are analytical tools for estimating how a training point affects a fitted model or a downstream prediction. In modern machine learning they are often used as approximations: instead of retraining after changing one point, the method estimates the effect through gradients and curvature information.[^influence]

## Estimating the effect of one record

If a researcher can estimate the effect of a point, group, or weighted subset, they can ask which data should be removed, downweighted, kept, or inspected. Influence functions therefore connect [data selection](./Data_Selection.md), [machine unlearning](./Machine_Unlearning.md), fairness correction, and robustness analysis. The same idea also motivates why Hessian-vector products and second-order approximations appear in unlearning papers.

## From influence estimates to deletion

Qiao's unlearning work uses influence-style reasoning in several forms. [Hessian-Free Online Certified Unlearning](./Hessian_Free_Online_Certified_Unlearning.md) relies on efficient updates without explicit Hessian inversion. [Beyond Binary Erasure](./Soft_Weighted_Machine_Unlearning.md) uses weighted influence to turn a deletion problem into a corrective intervention for fairness and robustness. Influence functions provide tools for analyzing local sensitivity in Qiao's research on data operations.

## See also

- [Machine Unlearning](./Machine_Unlearning.md)
- [data-centric machine learning](./Data_Centric_Machine_Learning.md)
- [Fairness and Robustness](./Fairness_and_Robustness.md)
- [Hessian Free Online Certified Unlearning](./Hessian_Free_Online_Certified_Unlearning.md)

[^influence]: Koh and Liang, "Understanding Black-box Predictions via Influence Functions", ICML 2017, reintroduced classical influence-function ideas for explaining predictions in modern machine-learning models.
