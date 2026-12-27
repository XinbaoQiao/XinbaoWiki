---
type: Research concept
title: Collaborative Evaluation
description: >-
  Evidence from several sites can help distinguish a generation error from a
  valid example that one site rarely sees.
tags:
  - en
  - research
  - concept
  - research-concept
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-27T14:25:16.622Z'
content_hash: 'sha256:84420d0338b41d1c918102b4500fe945ad4128214ff7b0a9af802a708893d9a0'
reviewed_at: '2026-12-27T14:25:37.748Z'
review_due: '2027-06-25'
language: en
lifecycle:
  status: active
  confidence: 0.8
  review: periodic or when linked evidence changes
  retention: semantic memory with quality warnings
  reviewedAt: '2026-12-27T14:25:37.748Z'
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
In **collaborative evaluation**, several parties assess a model, its predictions or the quality of its data. An example that one site rejects as implausible may be routine elsewhere. Interpreting their scores requires knowing both what each site has seen and which criteria it applies.

## Sample weighting and population representation

A model may work well at a large site and poorly at a smaller one. Weighting observations equally gives larger sites more influence on the overall score. Weighting sites equally gives the mean of the site scores. Both averages can conceal large error rates within a particular group.

## Sources of disagreement

A low score may reflect an error, a difference in standards or a gap in one evaluator’s experience. Comparing judgments on the same examples can help separate these explanations. A [shared reference distribution](./Distributed_Wasserstein_Barycenter.md) can broaden coverage when sites see different populations. If all sites miss the same cases, agreement offers little reassurance.

## Representative research

[Xinbao Qiao](./Xinbao_Qiao.md) and colleagues developed a method for verifying synthetic samples when reference data are distributed across sites. They combined local distributions into a shared Wasserstein reference. In image experiments with different class proportions across sites, this approach reduced diversity loss during recursive training.

| Paper | Conference |
| --- | --- |
| [When Sample Selection Bias Precipitates Model Collapse](./When_Sample_Selection_Bias_Precipitates_Model_Collapse.md) | [ICML 2026](https://icml.cc/Conferences/2026), 6-11 July 2026, Seoul, South Korea. |

## See also

- [Data Silos](./Data_Silos.md)
- [Synthetic Data](./Synthetic_Data_and_Model_Collapse.md)
