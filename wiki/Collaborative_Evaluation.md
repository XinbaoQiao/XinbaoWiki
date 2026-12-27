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
name: Collaborative Evaluation
summary: >-
  Evidence from several sites can help distinguish a generation error from a
  valid example that one site rarely sees.
occupation: Research concept
image: /topics/collaborative-evaluation.webp?v=63fa3f52f42a
image_alt: A yellow fish under a magnifier appears in just one of two observation cards.
image_caption: A species missing from one survey can be familiar to another observer.
research_parent: Data_Centric_Machine_Learning
short_title: Collaborative evaluation
show_summary: false
---
In **collaborative evaluation**, several parties assess a model, its predictions or the quality of its data. An example that one site rejects as implausible may be routine elsewhere. Interpreting their scores requires knowing both what each site has seen and which criteria it applies.

## Sample weighting and population representation

A model may work well at a large site and poorly at a smaller one. Weighting observations equally gives larger sites more influence on the overall score. Weighting sites equally gives the mean of the site scores. Both averages can conceal large error rates within a particular group.

## Sources of disagreement

A low score may reflect an error, a difference in standards or a gap in one evaluator’s experience. Comparing judgments on the same examples can help separate these explanations. A [[Distributed_Wasserstein_Barycenter|shared reference distribution]] can broaden coverage when sites see different populations. If all sites miss the same cases, agreement offers little reassurance.

## Representative research

[[Xinbao_Qiao|Xinbao Qiao]] and colleagues developed a method for verifying synthetic samples when reference data are distributed across sites. They combined local distributions into a shared Wasserstein reference. In image experiments with different class proportions across sites, this approach reduced diversity loss during recursive training.

| Paper | Conference |
| --- | --- |
| [[When_Sample_Selection_Bias_Precipitates_Model_Collapse|When Sample Selection Bias Precipitates Model Collapse]] | [ICML 2026](https://icml.cc/Conferences/2026), 6-11 July 2026, Seoul, South Korea. |

## See also

- [[Data_Silos]]
- [[Synthetic_Data_and_Model_Collapse|Synthetic Data]]
