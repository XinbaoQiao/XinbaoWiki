---
type: Research concept
title: Data Silos
description: Learning and evaluation across institutions with limited data sharing.
tags:
  - en
  - research
  - concept
  - research-concept
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-26T16:36:32.668Z'
content_hash: 'sha256:c3b8e54d074b87e38eb6eb01f56afd1fe7b24e70cf8c3ba6a95d2d9e74028726'
reviewed_at: '2026-12-26T16:39:03.886Z'
review_due: '2027-06-24'
language: en
lifecycle:
  status: active
  confidence: 0.8
  review: periodic or when linked evidence changes
  retention: semantic memory with quality warnings
  reviewedAt: '2026-12-26T16:39:03.886Z'
  reviewDue: '2027-06-24'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Data_Silos'
  chunking: markdown-heading-v1
source_ids: []
source_path: wiki/Data_Silos.md
---
**Data Silos** are organizational, legal, technical, or geographic separations that prevent all training data from being pooled in one place. Individual institutions, devices, or clients each hold only a partial view of the target distribution.

## Local data coverage

An observation that is rare at one institution may be common elsewhere. The smaller the local sample, the easier it is to miss such cases. In [networked learning](./AI_and_Networks.md), sharing summaries lets institutions compare coverage while keeping the underlying records local.

## Selection bias in local filtering

In [When Sample Selection Bias Precipitates Model Collapse](./When_Sample_Selection_Bias_Precipitates_Model_Collapse.md), each site checks generated examples against a limited set of real observations. Repeated rejection of valid examples can leave later models with little evidence of the missing groups.

## See also

- [Distributed Learning](./Distributed_Learning.md)
- [Collaborative Evaluation](./Collaborative_Evaluation.md)
