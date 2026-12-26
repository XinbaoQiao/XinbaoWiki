---
type: Research concept
title: Certified Data Removal
description: Deletion guarantees in machine unlearning.
tags:
  - en
  - research
  - concept
  - research-concept
  - machine-unlearning
timestamp: '2026-05-05T19:52:29+08:00'
modified: '2026-12-26T20:18:55.533Z'
content_hash: 'sha256:eac1e9a84e7b4237798e19e2902c1be9700f89c8abf9ee7463961a70c3168996'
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
  document_id: 'wiki:Certified_Data_Removal'
  chunking: markdown-heading-v1
source_ids: []
source_path: wiki/Certified_Data_Removal.md
---
**Certified Data Removal** refers to machine-learning methods that provide an explicit guarantee about the effect of removing data from a trained model. In [machine unlearning](./Machine_Unlearning.md), certification bounds how close the updated model is to a model retrained without the deleted data.[^certified]

## Deletion guarantees and the retraining baseline

The guarantee specifies a quantity to compare, such as a difference between parameter vectors or between distributions of trained models. It also specifies the allowed discrepancy and the assumptions under which the bound holds.

## Hessian-free online deletion

After training, Qiao and his coauthors use the saved sequence of model updates to estimate a correction vector for each record. A deletion request then requires adding the relevant corrections and noise calibrated to the error bound. Storing these vectors reduces response time at the cost of memory.

## See also

- [Hessian Free Online Certified Unlearning](./Hessian_Free_Online_Certified_Unlearning.md)
- [Influence Functions](./Influence_Functions.md)

[^certified]: Guo et al., "Certified Data Removal from Machine Learning Models", ICML 2020, is one reference point for treating deletion as a certified approximation to retraining.
