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

A model may work well at a large site and poorly at a smaller one. Weighting observations equally gives larger sites more influence on the overall score. Weighting sites equally gives the mean of the site scores. Both averages can conceal large error rates within a particular group.

## Sources of disagreement

A low score may reflect an error, a difference in standards or a gap in one evaluator’s experience. Comparing judgments on the same examples can help separate these explanations. A [[Distributed_Wasserstein_Barycenter|shared reference distribution]] can broaden coverage when sites see different populations. If all sites miss the same cases, agreement offers little reassurance.

## Representative research

[[Xinbao_Qiao|Xinbao Qiao]] and his coauthors studied verification of synthetic data across sites. They compared local and shared references to assess how rejecting unfamiliar but valid examples affects later generations of a model.

| Paper | Conference |
| --- | --- |
| [[When_Sample_Selection_Bias_Precipitates_Model_Collapse|When Sample Selection Bias Precipitates Model Collapse]] | [ICML 2026](https://icml.cc/Conferences/2026), 6-11 July 2026, Seoul, South Korea. |

## See also

- [[Data_Silos]]
- [[Synthetic_Data_and_Model_Collapse|Synthetic Data]]
