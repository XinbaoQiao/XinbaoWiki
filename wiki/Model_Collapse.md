---
type: Research concept
title: Model Collapse
description: Distributional degradation during recursive model training.
tags:
  - en
  - research
  - concept
  - research-concept
  - synthetic-data
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-27T11:36:31.721Z'
content_hash: 'sha256:0c527a365f3ab59aefc4640452a6cf5e3a91f53249525b8765a3322352ec14f5'
reviewed_at: '2026-12-27T11:37:02.924Z'
review_due: '2027-06-25'
name: Model Collapse
summary: Distributional degradation during recursive model training.
occupation: Research concept
research_parent: Synthetic_Data_and_Model_Collapse
show_summary: false
---
**Model Collapse** is a degenerative process in which a model trained recursively on generated or biased data loses information about the original data distribution. Collapse can appear as mode loss, reduced diversity, distorted class proportions, or worsening sample quality over generations.[^collapse]

## Loss of rare events

When models train repeatedly on [[Synthetic_Data_and_Model_Collapse|synthetic data]], the choice of generated examples and the proportion of real data help determine which patterns survive. Patterns that were rare in the original data can disappear first.

## Amplification through local selection

When records are held in [[Data_Silos|data silos]], a local filter may repeatedly discard examples that occur elsewhere. [[Xinbao_Qiao|Xinbao Qiao]] and colleagues studied this mechanism in their [[When_Sample_Selection_Bias_Precipitates_Model_Collapse|ICML 2026 paper]]. Distances from [[Wasserstein_Geometry|Wasserstein geometry]] quantify the drift between generated and reference distributions across generations.

## See also

- [[Recursive_Synthetic_Data_Training]]
- [[Sample_Selection_Bias]]

[^collapse]: Shumailov et al., ["AI models collapse when trained on recursively generated data"](https://www.nature.com/articles/s41586-024-07566-y), *Nature* 631 (2024), define model collapse in the context of indiscriminate recursive use of generated data and report the phenomenon across language models, variational autoencoders, and Gaussian mixture models.
