---
type: Research concept
title: Sample Selection Bias
description: >-
  How data selection can distort the distribution used for learning or
  evaluation.
tags:
  - en
  - research
  - concept
  - research-concept
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-26T12:02:04.286Z'
content_hash: 'sha256:dc5ebe857aac7bafeb42a23e541a59d911ebe9cfad2263b8b82fe384d12cb976'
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
  document_id: 'wiki:Sample_Selection_Bias'
  chunking: markdown-heading-v1
source_ids: []
source_path: wiki/Sample_Selection_Bias.md
---
**Sample Selection Bias** occurs when the data chosen for training or evaluation are not representative of the population or target distribution the model is expected to handle. Selection bias can compound when a model is repeatedly trained on generated or locally filtered data.

## When the retained sample misrepresents the population

Selection bias is one mechanism behind [Synthetic Data](./Synthetic_Data_and_Model_Collapse.md) failures. Selection bias is not merely a bad dataset label. It is a process: once a subset is preferred, missing modes may receive fewer examples, the model may generate them less often, and the next round of data may become even narrower. In low-resource networked settings, the same mechanism is sharper because rare modes may already be weakly represented before selection starts.

## Repeated selection in synthetic data

The ICML 2026 paper [When Sample Selection Bias Precipitates Model Collapse](./When_Sample_Selection_Bias_Precipitates_Model_Collapse.md) studies how local selection behavior can precipitate collapse in recursive synthetic-data training, especially when low-resource verifiers only see fragmented local evidence. This links Qiao's synthetic-data research with [AI and networks](./AI_and_Networks.md).

## See also

- [When Sample Selection Bias Precipitates Model Collapse](./When_Sample_Selection_Bias_Precipitates_Model_Collapse.md)
- [Data Selection](./Data_Selection.md)
- [Model Collapse](./Model_Collapse.md)
- [Data Silos](./Data_Silos.md)
