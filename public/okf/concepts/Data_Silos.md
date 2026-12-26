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
modified: '2026-12-26T12:02:04.230Z'
content_hash: 'sha256:85eb351d331c3794e5bcbfb603799ea81a3555a2c434431748b3731911874844'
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
  document_id: 'wiki:Data_Silos'
  chunking: markdown-heading-v1
source_ids: []
source_path: wiki/Data_Silos.md
---
**Data Silos** are organizational, legal, technical, or geographic separations that prevent all training data from being pooled in one place. Individual institutions, devices, or clients each hold only a partial view of the target distribution.

## What each site can observe

Data silos are a key reason why [AI and networks](./AI_and_Networks.md) differs from ordinary centralized machine learning. When each party only sees local data, model training and evaluation must work under communication, privacy, and representation constraints. A silo can be useful because it protects data ownership, but it also makes global diagnosis harder. Bias may be invisible locally and obvious only when evidence is compared across parties. This is especially consequential for low-resource holders whose local data may underrepresent tail regions from the start.

## When local filters miss rare examples

Data silos are central to [When Sample Selection Bias Precipitates Model Collapse](./When_Sample_Selection_Bias_Precipitates_Model_Collapse.md), where recursive synthetic-data training is studied under low-resource local sample-selection bias. In this setting, the research question is not just model accuracy, but how distributed parties can coordinate without assuming complete data access.

## See also

- [AI and Networks](./AI_and_Networks.md)
- [Distributed Learning](./Distributed_Learning.md)
- [Collaborative Evaluation](./Collaborative_Evaluation.md)
- [Sample Selection Bias](./Sample_Selection_Bias.md)
