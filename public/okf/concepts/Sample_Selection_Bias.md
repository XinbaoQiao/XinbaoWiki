---
type: Research concept
title: Sample Selection Bias
description: >-
  When selection favors some cases over others, a training or evaluation set can
  misrepresent the population the model will encounter.
tags:
  - en
  - research
  - concept
  - research-concept
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-27T13:43:31.316Z'
content_hash: 'sha256:280218f222678cf64c55b640c7f8c59f329a0b85c5be97813bc537ff0f611532'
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
  document_id: 'wiki:Sample_Selection_Bias'
  chunking: markdown-heading-v1
source_ids: []
source_path: wiki/Sample_Selection_Bias.md
---
**Sample selection bias** arises when the process that selects observations systematically changes the mix of cases relative to the target population. A filter that favors familiar images can exclude a class even as the number of accepted examples grows.

## Sample representativeness

A filter can retain a high proportion of plausible examples while excluding an entire group. In [synthetic data](./Synthetic_Data_and_Model_Collapse.md), this distinction matters because the retained examples often become the training set for the next model.

## Repeated selection in synthetic data

The ICML 2026 study [When Sample Selection Bias Precipitates Model Collapse](./When_Sample_Selection_Bias_Precipitates_Model_Collapse.md) examines filters with limited access to real data. If a filter repeatedly rejects rare examples, later models may generate even fewer of them. In a [network of participants](./AI_and_Networks.md), observations from other sites can complement the local reference.

## See also

- [Data Selection](./Data_Selection.md)
- [Model Collapse](./Model_Collapse.md)
