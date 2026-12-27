---
type: Research concept
title: Collaborative Evaluation
description: >-
  Joint assessment of models, predictions and samples by participants with
  different observations and evaluation criteria.
tags:
  - en
  - research
  - concept
  - research-concept
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-27T11:36:31.682Z'
content_hash: 'sha256:42e45a597998c106c2050cd5112af606a1c0b3a747a2421acf3839fd47726063'
reviewed_at: '2026-12-27T11:37:02.924Z'
review_due: '2027-06-25'
language: en
lifecycle:
  status: active
  confidence: 0.8
  review: periodic or when linked evidence changes
  retention: semantic memory with quality warnings
  reviewedAt: '2026-12-27T11:37:02.924Z'
  reviewDue: '2027-06-25'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Collaborative_Evaluation'
  chunking: markdown-heading-v1
source_ids:
  - src-766234e11681dad2
source_path: wiki/Collaborative_Evaluation.md
---
**Collaborative evaluation** combines evidence from several participants to assess a model, a prediction or a data sample. Each evaluator may have access to different observations, use a different standard or encounter different kinds of errors.

## Sample weighting and population representation

A model may work well at a large site and poorly at a smaller one. Weighting observations equally gives larger sites more influence on the overall score. Weighting sites equally gives the mean of the site scores. Both averages can conceal large error rates within a particular group.

## Sources of disagreement

A low score may reflect an error, a difference in standards or a gap in one evaluator’s experience. Comparing judgments on the same examples can help separate these explanations. A [shared reference distribution](./Distributed_Wasserstein_Barycenter.md) can broaden coverage when sites see different populations. If all sites miss the same cases, agreement offers little reassurance.

## Representative research

[Xinbao Qiao](./Xinbao_Qiao.md) and his coauthors studied verification of synthetic data across sites. They compared local and shared references to assess how rejecting unfamiliar but valid examples affects later generations of a model.

| Paper | Conference |
| --- | --- |
| [When Sample Selection Bias Precipitates Model Collapse](./When_Sample_Selection_Bias_Precipitates_Model_Collapse.md) | [ICML 2026](https://icml.cc/Conferences/2026), 6-11 July 2026, Seoul, South Korea. |

## See also

- [Data Silos](./Data_Silos.md)
- [Synthetic Data](./Synthetic_Data_and_Model_Collapse.md)
