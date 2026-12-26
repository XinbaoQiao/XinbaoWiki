---
type: Research topic
title: Data Selection
description: >-
  Which records to keep, how much weight each should have and how to detect gaps
  left by a selection rule.
tags:
  - en
  - research
  - topic
  - research-topic
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-26T13:35:38.588Z'
content_hash: 'sha256:1b78140485741b3776cc1c36e79bb5183f43ec24a61a6f5a142b1e1015909a3f'
reviewed_at: '2026-12-26T13:35:40.366Z'
review_due: '2027-06-24'
language: en
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-26T13:35:40.366Z'
  reviewDue: '2027-06-24'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Data_Selection'
  chunking: markdown-heading-v1
source_ids: []
source_path: wiki/Data_Selection.md
---
**Data selection** determines which observations enter a training or evaluation set. Weighting determines how much each observation counts. Removing a duplicate and discarding the only record of a rare event both shrink a dataset, with very different consequences.

## Which examples are worth keeping?

An unusual record might be a labeling error or an important exception. A filter that favors familiar examples can raise the average score of selected records while excluding whole groups. Checking what was rejected against the population of interest helps reveal [selection bias](./Sample_Selection_Bias.md).

## How much should a record count?

A hard filter keeps or discards an example. A weighting rule can give less influence to an uncertain observation while retaining it for training. [Influence functions](./Influence_Functions.md) estimate how a small change in weight might affect a prediction. Evaluating the result requires checking group errors and performance on independent data.

## Representative research

Qiao and coauthors studied how [repeated filtering](./When_Sample_Selection_Bias_Precipitates_Model_Collapse.md) can narrow the range of examples a generator produces. In [soft-weighted unlearning](./Soft_Weighted_Machine_Unlearning.md), they examined how changing sample weights affects fairness and robustness. Lowering a weight alone cannot certify deletion.

## See also

- [Sample Selection Bias](./Sample_Selection_Bias.md)
- [data-centric machine learning](./Data_Centric_Machine_Learning.md)
- [Distributed Learning](./Distributed_Learning.md)
- [Synthetic Data](./Synthetic_Data.md)
