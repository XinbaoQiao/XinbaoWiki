---
type: Research topic
title: Fairness and Robustness
description: >-
  Error rates across groups reveal disparities that overall accuracy can hide.
  Changes to inputs or labels test how well predictions hold up.
tags:
  - en
  - research
  - topic
  - research-topic
timestamp: '2026-05-05T20:55:21+08:00'
modified: '2026-12-27T14:25:16.644Z'
content_hash: 'sha256:659651561e3caa436f2ff14d55afbc38c84a92aadd8341b1694da338eac75598'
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
  document_id: 'wiki:Fairness_and_Robustness'
  chunking: markdown-heading-v1
source_ids:
  - src-998b6c4324199ad3
source_path: wiki/Fairness_and_Robustness.md
---
A model can achieve high accuracy while making most of its mistakes in one group. It can also perform well on clean inputs and fail when conditions change. **Fairness** concerns the distribution and consequences of decisions across groups. **Robustness** concerns how sensitive those decisions are to specified changes.

## Group disparities in prediction errors

A missed case and a false alarm can have different consequences. Comparing each kind of error across groups makes disparities visible. The choice of groups, the reliability of their labels and the number of observations in each group all affect how well those differences can be estimated.

## Robustness to changes in data

A test might vary the quality of the input, introduce errors in training labels or change the mix of cases seen at deployment. Comparing each group’s performance before and after the change helps reveal whether a decline is widespread or concentrated in one group.

## Representative research

[Xinbao Qiao](./Xinbao_Qiao.md) and colleagues proposed soft-weighted [unlearning](./Machine_Unlearning.md), a [data-centric approach](./Data_Centric_Machine_Learning.md) that optimizes [sample weights](./Data_Selection.md) through a convex quadratic program. The method targets fairness or adversarial robustness subject to a bound on estimated utility loss. It typically preserved more predictive utility than binary deletion in the reported experiments.

| Paper | Conference |
| --- | --- |
| [Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness](./Soft_Weighted_Machine_Unlearning.md) | [AAAI 2026](https://aaai.org/conference/aaai/aaai-26/), 20-27 January 2026, Singapore. |

## See also

- [Influence Functions](./Influence_Functions.md)
