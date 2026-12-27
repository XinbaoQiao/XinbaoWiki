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
modified: '2026-12-27T05:59:31.929Z'
content_hash: 'sha256:568aaf635bf14698f7a1e49617ef92d13bd7d3ef53e4d4ffe8d86361c41349c8'
reviewed_at: '2026-12-27T05:59:55.442Z'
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
  reviewedAt: '2026-12-27T05:59:55.442Z'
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
**Data-Centric Machine Learning** studies how decisions about training data affect a model’s behavior. Xinbao Qiao studies data acquisition, data use and data deletion across the lifecycle of a model.

## Data Acquisition

Qiao studies how [synthetic data generation](./Synthetic_Data.md) affects data quality, privacy and generalization. A local filter can measure the similarity of an example to familiar cases, but may have seen very few valid examples of a rare event. When other sites have seen similar cases, [collaborative evaluation](./Collaborative_Evaluation.md) can help the filter recognize a rare but valid example. Repeated rejection of rare cases can narrow the coverage of later training sets and contribute to [model collapse](./Synthetic_Data_and_Model_Collapse.md).

## Data Use

Qiao studies data modeling, collaborative optimization and learning system design. [Selection and weighting](./Data_Selection.md) determine which records enter training and their relative contributions. When data reside on different devices, [network conditions](./AI_and_Networks.md) also affect which information the devices can share and how often they can exchange updates.

## Data Deletion

Qiao studies the costs and guarantees of [machine unlearning](./Machine_Unlearning.md). Removing a record from storage leaves the model’s parameters unchanged. His studies of certified removal and random forests examine the updates needed to remove the record’s influence. Soft-weighted unlearning studies the effects of retaining part of a sample’s influence on fairness or robustness.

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
