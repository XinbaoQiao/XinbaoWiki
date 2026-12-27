---
type: Research topic
title: Data Selection
description: >-
  Selection determines which examples enter training. Weighting sets how
  strongly each example contributes.
tags:
  - en
  - research
  - topic
  - research-topic
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-27T14:25:16.627Z'
content_hash: 'sha256:014e320b7d71b2ae8d6a9f186dcbdee6d56f5a6f1744ec328306359c1942eccb'
reviewed_at: '2026-12-27T14:25:37.748Z'
review_due: '2027-06-25'
language: en
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-27T14:25:37.748Z'
  reviewDue: '2027-06-25'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Data_Selection'
  chunking: markdown-heading-v1
source_ids:
  - src-766234e11681dad2
  - src-998b6c4324199ad3
source_path: wiki/Data_Selection.md
---
**Data selection** determines which observations enter a training or evaluation set. Weighting determines how much each observation counts. Removing a duplicate and discarding the only record of a rare event both shrink a dataset, with very different consequences.

## Sample representativeness

An unusual record might be a labeling error or an important exception. A filter that favors familiar examples can raise the average score of selected records while excluding whole groups. Checking what was rejected against the population of interest helps reveal [selection bias](./Sample_Selection_Bias.md).

## Sample weights and model utility

A hard filter keeps or discards an example. A weighting rule can give less influence to an uncertain observation while retaining it for training. [Influence functions](./Influence_Functions.md) estimate how a small change in weight might affect a prediction. Evaluating the result requires checking group errors and performance on independent data.

## Representative research

[Xinbao Qiao](./Xinbao_Qiao.md) and collaborators studied the effects of both selection and weighting. They showed how biased filtering can accelerate model collapse during recursive training. For fairness and robustness objectives, they formulated reweighting as a convex quadratic program with a constraint on estimated utility loss.

| Paper | Conference |
| --- | --- |
| [When Sample Selection Bias Precipitates Model Collapse](./When_Sample_Selection_Bias_Precipitates_Model_Collapse.md) | [ICML 2026](https://icml.cc/Conferences/2026), 6-11 July 2026, Seoul, South Korea. |
| [Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness](./Soft_Weighted_Machine_Unlearning.md) | [AAAI 2026](https://aaai.org/conference/aaai/aaai-26/), 20-27 January 2026, Singapore. |

## See also

- [Synthetic Data](./Synthetic_Data.md)
