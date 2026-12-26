---
type: Research topic
title: Data-centric machine learning
description: 'How generating, selecting and removing examples changes what a model learns.'
tags:
  - en
  - research
  - topic
  - research-topic
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-26T12:06:57.897Z'
content_hash: 'sha256:8865de70e86fd86d583e3818de8e6394919d96bed8bd819fcc7076c0f8556dc2'
reviewed_at: '2026-12-26T12:07:08.287Z'
review_due: '2027-06-24'
language: en
aliases:
  - Data-Centric Machine Learning
  - Data lifecycle
  - Data selection and weighting
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-26T12:07:08.287Z'
  reviewDue: '2027-06-24'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Data_Centric_Machine_Learning'
  chunking: markdown-heading-v1
source_ids: []
source_path: wiki/Data_Centric_Machine_Learning.md
---
**Data-centric machine learning** studies how the choice of training examples affects a model. The same record may be valuable because it is rare, receive little weight because it looks unusual, and later need to be removed at its owner’s request.

## The data lifecycle

1. **[Data generation](./Synthetic_Data_and_Model_Collapse.md)** If each new model trains on examples produced by its predecessor, which patterns survive repeated rounds of filtering?
2. **[Selecting and weighting examples](./Data_Selection.md)** How can a learner keep informative observations when it has a limited budget for training or communication?
3. **[Data deletion and unlearning](./Machine_Unlearning.md)** After a deletion request, which parts of the trained model need to change? How can the result be checked against retraining?

## When a rare example looks like an error

A local filter has a blind spot. It can tell how closely a new example resembles the records it has seen, but it may have seen very few examples of a perfectly valid case. [Comparing evidence across sites](./Collaborative_Evaluation.md) can help distinguish an unfamiliar observation from an error. The cost of gathering that evidence links this problem to [AI and networks](./AI_and_Networks.md).

## Changing a trained model

Removing a record from storage leaves the model’s parameters unchanged. Qiao’s work on [certified removal](./Hessian_Free_Online_Certified_Unlearning.md) and [random forests](./DynFrs.md) studies how to update the model itself. [Soft-weighted unlearning](./Soft_Weighted_Machine_Unlearning.md) addresses a related decision, how far to reduce an example’s influence when the goal is to improve fairness or robustness.

## Publications

| Paper | Conference |
| --- | --- |
| [Hessian-Free Online Certified Unlearning](./Hessian_Free_Online_Certified_Unlearning.md) | ICLR 2025, 24-28 April 2025, Singapore. |
| [DynFrs: An Efficient Framework for Machine Unlearning in Random Forest](./DynFrs.md) | ICLR 2025, 24-28 April 2025, Singapore. |
| [Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness](./Soft_Weighted_Machine_Unlearning.md) | AAAI 2026, 20-27 January 2026, Singapore. |
| [When Sample Selection Bias Precipitates Model Collapse](./When_Sample_Selection_Bias_Precipitates_Model_Collapse.md) | ICML 2026, 6-11 July 2026, Seoul. |

## See also

- [Sample selection bias](./Sample_Selection_Bias.md)
- [Influence functions](./Influence_Functions.md)
- [Fairness and robustness](./Fairness_and_Robustness.md)
