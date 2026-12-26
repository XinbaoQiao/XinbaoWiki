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
language: en
aliases:
  - Synthetic Data and Model Collapse
relations:
  - type: depends-on
    target: Synthetic_Data
    label: concept foundation
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-26T12:02:47.133Z'
  reviewDue: '2027-06-24'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Synthetic_Data_and_Model_Collapse'
  chunking: markdown-heading-v1
source_ids:
  - src-3e9d5d7dceceebc1
source_path: wiki/Synthetic_Data_and_Model_Collapse.md
---
A generator can produce a valid example that looks unfamiliar to the person or model checking it. Rejecting it once may have little effect. If the accepted examples train the next generator, repeated rejection can make a whole category harder to generate.

## How a filter changes the next generation

The effect depends on which [generated examples](./Synthetic_Data.md) enter the training set and how much original data remains. In studies of [recursive training](./Recursive_Synthetic_Data_Training.md), retaining original observations can reduce degradation.[^collapse] The risk of [model collapse](./Model_Collapse.md) varies with the training procedure.

## When verification data are scarce

In [their ICML 2026 study](./When_Sample_Selection_Bias_Precipitates_Model_Collapse.md), Qiao and coauthors examined [selection bias](./Sample_Selection_Bias.md) when a verifier has limited access to real observations. If a rare group is missing from its reference data, the verifier may systematically remove that group from future training rounds.

[Collaborative evaluation](./Collaborative_Evaluation.md) gives the verifier a second source of evidence. It can help when another site has observations that fill the gap. If all sites miss the same group, pooling their knowledge alone cannot supply it.

## Publications

| Paper | Conference |
| --- | --- |
| [When Sample Selection Bias Precipitates Model Collapse](./When_Sample_Selection_Bias_Precipitates_Model_Collapse.md) | ICML 2026, 6-11 July 2026, Seoul. |

## See also

- [Data selection](./Data_Selection.md)
- [Data silos](./Data_Silos.md)
- [Wasserstein geometry](./Wasserstein_Geometry.md)

[^collapse]: Shumailov et al., ["AI models collapse when trained on recursively generated data"](https://www.nature.com/articles/s41586-024-07566-y), *Nature* 631, 755-759 (2024), is a primary reference for the recursive model-collapse framing and reports reduced degradation when part of the original data is preserved.
