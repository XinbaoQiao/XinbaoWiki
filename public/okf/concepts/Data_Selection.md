---
type: Research concept
title: Data Selection
description: Selection of training or evaluation data under reliability constraints.
tags:
  - en
  - research
  - concept
  - research-concept
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-26T12:02:04.228Z'
content_hash: 'sha256:8fe584bdb0418e14574898eaf00069ecfe1ca359d6b5b7616b4c1c415e87a33c'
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
  document_id: 'wiki:Data_Selection'
  chunking: markdown-heading-v1
source_ids: []
source_path: wiki/Data_Selection.md
---
**Data selection** determines which examples a model sees during training. A related choice is how much weight to give each example. Removing a duplicate and discarding the only observation of a rare event both shrink a dataset, with very different consequences.

## Which examples survive the filter?

A filter that favors familiar examples can improve the apparent quality of a batch while narrowing its coverage. Qiao and his coauthors showed how [local selection bias](./When_Sample_Selection_Bias_Precipitates_Model_Collapse.md) can compound over successive generations of synthetic data. A generator that rarely sees an event has fewer chances to reproduce it.

## Adjusting a sample’s weight

After training, the same question arises in a different form. How much would a prediction change if one example counted less? [Influence functions](./Influence_Functions.md) estimate that change. In [soft-weighted unlearning](./Soft_Weighted_Machine_Unlearning.md), the researchers studied partial adjustments to training weights for fairness and robustness objectives. A partial adjustment alone offers no certificate of deletion.

## See also

- [Sample Selection Bias](./Sample_Selection_Bias.md)
- [data-centric machine learning](./Data_Centric_Machine_Learning.md)
- [Distributed Learning](./Distributed_Learning.md)
- [Synthetic Data](./Synthetic_Data.md)
