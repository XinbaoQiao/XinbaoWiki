---
type: Research concept
title: Influence Functions
description: >-
  An influence function estimates how a small change in the weight of one
  training example affects a fitted model or a prediction.
tags:
  - en
  - research
  - concept
  - research-concept
timestamp: '2026-05-05T19:52:29+08:00'
modified: '2026-12-27T13:43:31.248Z'
content_hash: 'sha256:2df838224fccb2d64782468571e2a3e3deb4e8e1d30f19dcb7e0711be29a9dff'
reviewed_at: '2026-12-27T13:46:48.511Z'
review_due: '2027-06-25'
language: en
lifecycle:
  status: active
  confidence: 0.8
  review: periodic or when linked evidence changes
  retention: semantic memory with quality warnings
  reviewedAt: '2026-12-27T13:46:48.511Z'
  reviewDue: '2027-06-25'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Influence_Functions'
  chunking: markdown-heading-v1
source_ids: []
source_path: wiki/Influence_Functions.md
---
To trace a mistaken prediction to its training data, one could change the weight of each example in turn and retrain the model each time. **Influence functions** use the gradient and curvature of the loss to estimate the effect of a small weight change without all those training runs.[^influence]

## Sample influence on predictions

A small change in a record’s weight can affect one prediction more than another. Estimates of this sensitivity help identify records for review in [data selection](./Data_Selection.md) and approximate the effects of removing them in [machine unlearning](./Machine_Unlearning.md).

## Influence estimates in data removal

In [Hessian-Free Online Certified Unlearning](./Hessian_Free_Online_Certified_Unlearning.md), the authors use the recorded training trajectory to precompute a correction for each record after training. In [Beyond Binary Erasure](./Soft_Weighted_Machine_Unlearning.md), the authors estimate the effects of reweighting on predictive utility and on a fairness or robustness objective.

## See also

- [Fairness and Robustness](./Fairness_and_Robustness.md)

[^influence]: Koh and Liang, "Understanding Black-box Predictions via Influence Functions", ICML 2017, reintroduced classical influence-function ideas for explaining predictions in modern machine-learning models.
