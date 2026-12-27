---
type: Research area
title: Data-Centric Machine Learning
description: 'The effects of data acquisition, use and deletion on model behavior.'
tags:
  - en
  - research
  - area
  - research-area
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-27T11:36:31.686Z'
content_hash: 'sha256:8d8dd9a98c97a9a2fba119fac31b10049704137501be8184aadfc845c2f110b4'
reviewed_at: '2026-12-27T11:37:02.924Z'
review_due: '2027-06-25'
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
  reviewedAt: '2026-12-27T11:37:02.924Z'
  reviewDue: '2027-06-25'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Data_Centric_Machine_Learning'
  chunking: markdown-heading-v1
source_ids:
  - src-508cc93a8723d9eb
  - src-766234e11681dad2
  - src-998b6c4324199ad3
source_path: wiki/Data_Centric_Machine_Learning.md
---
**Data-Centric Machine Learning** studies how decisions about training data affect a model’s behavior. [Xinbao Qiao](./Xinbao_Qiao.md) examines how examples enter a training set, how they shape predictions and what it takes to remove their influence.

## Data Acquisition

[Synthetic data generation](./Synthetic_Data.md) can supplement scarce observations, but the quality of generated examples matters for privacy and generalization. A filter trained on local records may reject a valid example of a rare event. [Evidence from other sites](./Collaborative_Evaluation.md) can help distinguish unfamiliar cases from errors. Repeatedly excluding rare cases narrows the range of examples available for later training and can contribute to [model collapse](./Synthetic_Data_and_Model_Collapse.md).

## Data Use

[Selection and weighting](./Data_Selection.md) determine which records enter training and how much each contributes. In a distributed system, [network conditions](./AI_and_Networks.md) also limit the information devices can share and how often they can exchange updates. These constraints shape the design of collaborative learning algorithms.

## Data Deletion

Deleting a record from storage leaves the trained model unchanged. [Machine unlearning](./Machine_Unlearning.md) aims to remove its influence without retraining the entire model. Research on certified removal and random forests examines the cost and guarantees of these updates. Soft-weighted unlearning examines how retaining part of a record’s influence affects fairness and robustness.

## Publications

| Paper | Conference |
| --- | --- |
| [When Sample Selection Bias Precipitates Model Collapse](./When_Sample_Selection_Bias_Precipitates_Model_Collapse.md) | [ICML 2026](https://icml.cc/Conferences/2026), 6-11 July 2026, Seoul, South Korea. |
| [Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness](./Soft_Weighted_Machine_Unlearning.md) | [AAAI 2026](https://aaai.org/conference/aaai/aaai-26/), 20-27 January 2026, Singapore. |
| [Hessian-Free Online Certified Unlearning](./Hessian_Free_Online_Certified_Unlearning.md) | [ICLR 2025](https://iclr.cc/Conferences/2025), 24-28 April 2025, Singapore. |
| [DynFrs: An Efficient Framework for Machine Unlearning in Random Forest](./DynFrs.md) | [ICLR 2025](https://iclr.cc/Conferences/2025), 24-28 April 2025, Singapore. |

## See also

- [Sample selection bias](./Sample_Selection_Bias.md)
- [Influence functions](./Influence_Functions.md)
