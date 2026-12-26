---
type: Research topic
title: Synthetic data and model collapse
description: >-
  How the source, selection and repeated use of generated examples change what
  later models can reproduce.
tags:
  - en
  - research
  - synthetic-data
  - topic
  - research-topic
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-26T13:35:38.635Z'
content_hash: 'sha256:4c60d467fe2c8b9740b03f4f1eb02b67890c09f14ba4f040cc393c999bed6494'
reviewed_at: '2026-12-26T13:35:40.380Z'
review_due: '2027-06-24'
name: Synthetic data and model collapse
summary: >-
  How the source, selection and repeated use of generated examples change what
  later models can reproduce.
aliases:
  - Synthetic Data and Model Collapse
occupation: Research topic
image: /topics/synthetic-data.webp?v=22b15c45b3c8
image_alt: >-
  Across three successive schools of fish, the yellow fish disappears first,
  then the red ones. Only teal fish remain.
image_caption: Biased filtering across training rounds can eliminate rare but valid examples.
relations:
  - type: depends-on
    target: Synthetic_Data
    label: concept foundation
research_parent: Data_Centric_Machine_Learning
short_title: Synthetic data
show_summary: false
---
[[Synthetic_Data|Synthetic data]] can supplement observations that are expensive or difficult to collect. When a model learns from earlier models’ outputs, its training set also reflects what those models missed. **Model collapse** describes a loss of fidelity to the original distribution that can develop over successive generations.

## What enters the next training set?

In [[Recursive_Synthetic_Data_Training|recursive training]], generated examples may replace earlier observations or join a growing dataset. The proportion of original data, the diversity of the generator and the way examples are selected all matter. Retaining some original observations has reduced degradation in studies of [[Model_Collapse|model collapse]].[^collapse]

## Which changes are easy to miss?

Individual outputs may look convincing even as rare cases disappear from a batch. Comparing successive generations against a fixed set of real observations helps distinguish changes in quality from changes in coverage. A reference set too small to include a rare group will also struggle to reveal its loss.

## Representative research

Qiao and coauthors examined [[Sample_Selection_Bias|selection bias]] in [[When_Sample_Selection_Bias_Precipitates_Model_Collapse|synthetic data verification]]. They studied how a local filter can repeatedly exclude unfamiliar examples and whether [[Collaborative_Evaluation|evidence from other sites]] can fill gaps in the verifier’s observations.

## Publications

| Paper | Conference |
| --- | --- |
| [[When_Sample_Selection_Bias_Precipitates_Model_Collapse|When Sample Selection Bias Precipitates Model Collapse]] | ICML 2026, 6-11 July 2026, Seoul. |

## See also

- [[Data_Selection|Data selection]]
- [[Data_Silos|Data silos]]
- [[Wasserstein_Geometry|Wasserstein geometry]]

[^collapse]: Shumailov et al., ["AI models collapse when trained on recursively generated data"](https://www.nature.com/articles/s41586-024-07566-y), *Nature* 631, 755-759 (2024), is a primary reference for the recursive model-collapse framing and reports reduced degradation when part of the original data is preserved.
