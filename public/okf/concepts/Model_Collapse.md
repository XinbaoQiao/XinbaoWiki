---
type: Research concept
title: Model Collapse
description: >-
  Successive models trained on earlier outputs may lose the ability to reproduce
  rare cases.
tags:
  - en
  - research
  - concept
  - research-concept
  - synthetic-data
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-27T13:43:31.298Z'
content_hash: 'sha256:fee8464d1542f29a8e4f6e8fc4a01bbdfcdd2af7212ee49db660764eb4a89c47'
reviewed_at: '2026-12-27T13:46:48.511Z'
review_due: '2027-06-25'
language: en
lifecycle:
  status: active
  confidence: 0.8
  review: periodic or when linked evidence changes
  retention: semantic memory with quality warnings
  reviewedAt: '2026-12-27T13:46:48.511Z'
  reviewDue: '2027-06-25'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Model_Collapse'
  chunking: markdown-heading-v1
source_ids:
  - src-3e9d5d7dceceebc1
source_path: wiki/Model_Collapse.md
---
A generator can produce convincing images while depicting an increasingly narrow range of subjects. **Model collapse** is the progressive loss of information about the original distribution as models train on earlier outputs. Class proportions can drift, and individual examples can also deteriorate.[^collapse]

## Loss of rare events

When models train repeatedly on [synthetic data](./Synthetic_Data_and_Model_Collapse.md), the choice of generated examples and the proportion of real data help determine which patterns survive. Patterns that were rare in the original data can disappear first.

## Amplification through local selection

When records are held in [data silos](./Data_Silos.md), a local filter may repeatedly discard examples that occur elsewhere. [Xinbao Qiao](./Xinbao_Qiao.md) and colleagues studied this mechanism in their [ICML 2026 paper](./When_Sample_Selection_Bias_Precipitates_Model_Collapse.md). Distances from [Wasserstein geometry](./Wasserstein_Geometry.md) quantify the drift between generated and reference distributions across generations.

## See also

- [Recursive Synthetic Data Training](./Recursive_Synthetic_Data_Training.md)
- [Sample Selection Bias](./Sample_Selection_Bias.md)

[^collapse]: Shumailov et al., ["AI models collapse when trained on recursively generated data"](https://www.nature.com/articles/s41586-024-07566-y), *Nature* 631 (2024), define model collapse in the context of indiscriminate recursive use of generated data and report the phenomenon across language models, variational autoencoders, and Gaussian mixture models.
