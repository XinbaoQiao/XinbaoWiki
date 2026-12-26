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
modified: '2026-12-26T18:29:47.238Z'
content_hash: 'sha256:8bb6b5ab76f19e635bce98b0e80fcce62bd04ecd6fd05ff7a9b984b38b4d3bcc'
reviewed_at: '2026-12-26T18:29:48.841Z'
review_due: '2027-06-24'
name: Collaborative Evaluation
summary: >-
  Joint assessment of models, predictions and samples by participants with
  different observations and evaluation criteria.
occupation: Research concept
image: /topics/collaborative-evaluation.webp?v=63fa3f52f42a
image_alt: A yellow fish under a magnifier appears in just one of two observation cards.
image_caption: A species missing from one survey can be familiar to another observer.
research_parent: Data_Centric_Machine_Learning
short_title: Collaborative evaluation
show_summary: false
---
**Collaborative evaluation** combines evidence from several participants to assess a model, a prediction or a data sample. Each evaluator may have access to different observations, use a different standard or encounter different kinds of errors.

## Sample weighting and population representation

A model may work well at a large site and poorly at a smaller one. Giving each observation equal weight describes the average case in the pooled data. Giving each site equal weight describes performance at a typical site. Both averages can conceal large error rates within a particular group.

## Sources of disagreement

A low score may reflect an error, a difference in standards or a gap in one evaluator’s experience. Comparing judgments on the same examples can help separate these explanations. A [[Distributed_Wasserstein_Barycenter|shared reference distribution]] can broaden coverage when sites see different populations. If all sites miss the same cases, agreement offers little reassurance.

## Representative research

Qiao and coauthors studied verification of synthetic data across sites. They compared local and shared references to assess how rejecting unfamiliar but valid examples affects later generations of a model.

| Paper | Conference |
| --- | --- |
| [[When_Sample_Selection_Bias_Precipitates_Model_Collapse|When Sample Selection Bias Precipitates Model Collapse]] | [ICML 2026](https://icml.cc/Conferences/2026), 6-11 July 2026, Seoul, South Korea. |

## See also

- [[Data_Silos]]
- [[Synthetic_Data_and_Model_Collapse|Synthetic Data]]
