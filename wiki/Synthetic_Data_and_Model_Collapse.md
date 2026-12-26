---
type: Research topic
title: Synthetic data and model collapse
description: Why repeated filtering can make rare but valid examples disappear.
tags:
  - en
  - research
  - topic
  - research-topic
  - synthetic-data
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-26T12:02:04.294Z'
content_hash: 'sha256:40cafb45f6034705cc3ecaadf6cd089a012c68e029652fad637bda22305700cb'
reviewed_at: '2026-12-26T12:02:47.133Z'
review_due: '2027-06-24'
name: Synthetic data and model collapse
summary: Why repeated filtering can make rare but valid examples disappear.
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
A generator can produce a valid example that looks unfamiliar to the person or model checking it. Rejecting it once may have little effect. If the accepted examples train the next generator, repeated rejection can make a whole category harder to generate.

## How a filter changes the next generation

The effect depends on which [[Synthetic_Data|generated examples]] enter the training set and how much original data remains. In studies of [[Recursive_Synthetic_Data_Training|recursive training]], retaining original observations can reduce degradation.[^collapse] The risk of [[Model_Collapse|model collapse]] varies with the training procedure.

## When verification data are scarce

In [[When_Sample_Selection_Bias_Precipitates_Model_Collapse|their ICML 2026 study]], Qiao and coauthors examined [[Sample_Selection_Bias|selection bias]] when a verifier has limited access to real observations. If a rare group is missing from its reference data, the verifier may systematically remove that group from future training rounds.

[[Collaborative_Evaluation|Collaborative evaluation]] gives the verifier a second source of evidence. It can help when another site has observations that fill the gap. If all sites miss the same group, pooling their knowledge alone cannot supply it.

## Publications

| Paper | Conference |
| --- | --- |
| [[When_Sample_Selection_Bias_Precipitates_Model_Collapse|When Sample Selection Bias Precipitates Model Collapse]] | ICML 2026, 6-11 July 2026, Seoul. |

## See also

- [[Data_Selection|Data selection]]
- [[Data_Silos|Data silos]]
- [[Wasserstein_Geometry|Wasserstein geometry]]

[^collapse]: Shumailov et al., ["AI models collapse when trained on recursively generated data"](https://www.nature.com/articles/s41586-024-07566-y), *Nature* 631, 755-759 (2024), is a primary reference for the recursive model-collapse framing and reports reduced degradation when part of the original data is preserved.
