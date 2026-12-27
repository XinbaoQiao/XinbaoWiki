---
type: Research concept
title: Certified Data Removal
description: >-
  A removal certificate bounds the difference between an updated model and a
  model retrained without the specified records.
tags:
  - en
  - research
  - concept
  - research-concept
  - machine-unlearning
timestamp: '2026-05-05T19:52:29+08:00'
modified: '2026-12-27T13:43:31.193Z'
content_hash: 'sha256:47f6c4bb4a06875e3e10548c35b07080cf155cd424dad5d15dce4c4ca4b463e0'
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
  document_id: 'wiki:Certified_Data_Removal'
  chunking: markdown-heading-v1
source_ids: []
source_path: wiki/Certified_Data_Removal.md
---
In [machine unlearning](./Machine_Unlearning.md), unchanged test accuracy tells us little about whether an individual record still influences a model. **Certified data removal** gives a provable bound on how the updated model differs from one retrained without that record.[^certified]

## Deletion guarantees and the retraining baseline

The guarantee specifies a quantity to compare, such as a difference between parameter vectors or between distributions of trained models. It also specifies the allowed discrepancy and the assumptions under which the bound holds.

## Hessian-free online deletion

After training, [Xinbao Qiao](./Xinbao_Qiao.md) and his coauthors use the saved sequence of model updates to estimate a correction vector for each record. A deletion request then requires adding the relevant corrections and noise calibrated to the error bound. Storing these vectors reduces response time at the cost of memory.

## See also

- [Hessian Free Online Certified Unlearning](./Hessian_Free_Online_Certified_Unlearning.md)
- [Influence Functions](./Influence_Functions.md)

[^certified]: Guo et al., "Certified Data Removal from Machine Learning Models", ICML 2020, is one reference point for treating deletion as a certified approximation to retraining.
