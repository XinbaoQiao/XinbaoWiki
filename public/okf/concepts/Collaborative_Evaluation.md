---
type: Research concept
title: Collaborative Evaluation
description: >-
  How several parties can assess generated samples when each sees only part of
  the underlying distribution.
tags:
  - en
  - research
  - concept
  - research-concept
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-26T12:02:04.221Z'
content_hash: 'sha256:f97424dccb9a1fef48d5985db9ed2df45a9dced3d92d54d9fee2748a81df4f77'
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
  document_id: 'wiki:Collaborative_Evaluation'
  chunking: markdown-heading-v1
source_ids: []
source_path: wiki/Collaborative_Evaluation.md
---
**Collaborative evaluation** brings together evidence from several sites to judge a model or a sample. It is useful when each site has seen a different part of the population.

## A rare example at one site

Consider a verifier trained on photographs from one coastline. A fish that rarely appears there may be common elsewhere. A low local score could mean the image is implausible, or simply that the verifier has seen few fish of that kind.

## Comparing local evidence

Qiao and his coauthors studied this distinction in [recursive training on synthetic data](./When_Sample_Selection_Bias_Precipitates_Model_Collapse.md). Once a local filter discards a rare example, the next generator has less evidence of it. Across rounds, the effect can grow. The researchers used a [shared reference distribution](./Distributed_Wasserstein_Barycenter.md) to compare samples against evidence from multiple sites. Its usefulness still depends on which populations those sites cover.

## See also

- [When Sample Selection Bias Precipitates Model Collapse](./When_Sample_Selection_Bias_Precipitates_Model_Collapse.md)
- [Data Silos](./Data_Silos.md)
- [Wasserstein Geometry](./Wasserstein_Geometry.md)
- [Synthetic Data](./Synthetic_Data_and_Model_Collapse.md)
