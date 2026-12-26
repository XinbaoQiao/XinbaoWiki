---
type: Research concept
title: Sample Selection Bias
description: >-
  Differences between the selected sample and the target population in training
  or evaluation.
tags:
  - en
  - research
  - concept
  - research-concept
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-26T16:39:00.910Z'
content_hash: 'sha256:6dc15076f26ba887d9f3a0209ecbf0f8196ce1096174051753df46c4f7df0f13'
reviewed_at: '2026-12-26T16:39:03.902Z'
review_due: '2027-06-24'
language: en
lifecycle:
  status: active
  confidence: 0.8
  review: periodic or when linked evidence changes
  retention: semantic memory with quality warnings
  reviewedAt: '2026-12-26T16:39:03.902Z'
  reviewDue: '2027-06-24'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Sample_Selection_Bias'
  chunking: markdown-heading-v1
source_ids: []
source_path: wiki/Sample_Selection_Bias.md
---
**Sample Selection Bias** occurs when the data chosen for training or evaluation are not representative of the population or target distribution the model is expected to handle. Selection bias can compound when a model is repeatedly trained on generated or locally filtered data.

## Sample representativeness

A filter can retain a high proportion of plausible examples while excluding an entire group. In [synthetic data](./Synthetic_Data_and_Model_Collapse.md), this distinction matters because the retained examples often become the training set for the next model.

## Repeated selection in synthetic data

The ICML 2026 study [When Sample Selection Bias Precipitates Model Collapse](./When_Sample_Selection_Bias_Precipitates_Model_Collapse.md) examines filters with limited access to real data. If a filter repeatedly rejects rare examples, later models may generate even fewer of them. In a [network of participants](./AI_and_Networks.md), observations from other sites can complement the local reference.

## See also

- [Data Selection](./Data_Selection.md)
- [Model Collapse](./Model_Collapse.md)
