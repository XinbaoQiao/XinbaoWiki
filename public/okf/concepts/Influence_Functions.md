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
modified: '2026-12-26T20:18:55.556Z'
content_hash: 'sha256:2041b41518a7837acc61e9455ca860aa91d32e6fe0f86d6a962a75b77409e7c9'
reviewed_at: '2026-12-26T20:20:48.972Z'
review_due: '2027-06-24'
language: en
lifecycle:
  status: active
  confidence: 0.8
  review: periodic or when linked evidence changes
  retention: semantic memory with quality warnings
  reviewedAt: '2026-12-26T20:20:48.972Z'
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

## Sample influence on predictions

A small change in a record’s weight can affect one prediction more than another. Estimates of this sensitivity help identify records for review in [data selection](./Data_Selection.md) and approximate the effects of removing them in [machine unlearning](./Machine_Unlearning.md).

## Influence estimates in data removal

In [Hessian-Free Online Certified Unlearning](./Hessian_Free_Online_Certified_Unlearning.md), the authors use the recorded training trajectory to precompute a correction for each record after training. In [Beyond Binary Erasure](./Soft_Weighted_Machine_Unlearning.md), the authors estimate the effects of reweighting on predictive utility and on a fairness or robustness objective.

## See also

- [Fairness and Robustness](./Fairness_and_Robustness.md)

[^influence]: Koh and Liang, "Understanding Black-box Predictions via Influence Functions", ICML 2017, reintroduced classical influence-function ideas for explaining predictions in modern machine-learning models.
