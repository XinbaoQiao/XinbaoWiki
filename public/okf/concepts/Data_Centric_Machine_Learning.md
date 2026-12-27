---
type: Research area
title: Data-Centric Machine Learning
description: >-
  From synthetic data generation to data deletion, Xinbao Qiao studies how
  individual examples affect predictions and how to remove their influence.
tags:
  - en
  - research
  - area
  - research-area
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-27T14:27:50.891Z'
content_hash: 'sha256:f2bf8d0ef6e43e0a7e1204a0d59ed6f8be21b33ba01fa4d73e55db078449b1a4'
reviewed_at: '2026-12-27T14:27:55.210Z'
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
  reviewedAt: '2026-12-27T14:27:55.210Z'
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
**Data-Centric Machine Learning** studies how the quality and composition of training data shape model behavior. [Xinbao Qiao](./Xinbao_Qiao.md) examines the acquisition, use and deletion of training data. His work addresses selection bias and methods for measuring, modifying or removing an individual example’s influence on a trained model.

## Data Acquisition

[Synthetic data generation](./Synthetic_Data.md) can supplement underrepresented classes in a training set. A filter trained or calibrated on local records alone may reject valid examples that are rare at that site. This bias can accumulate over successive generations of training and accelerate [model collapse](./Synthetic_Data_and_Model_Collapse.md). [Collaborative evaluation](./Collaborative_Evaluation.md) combines observations from several sites into a shared reference distribution to reduce local selection bias.

## Data Use

[Selection and weighting](./Data_Selection.md) determine how strongly each example influences training. Removing a record may narrow the gap in errors between groups at the cost of lower overall accuracy. Giving it less weight can retain some of its predictive value. Across sites, these decisions also depend on [what devices can share](./AI_and_Networks.md).

## Data Deletion

[Machine unlearning](./Machine_Unlearning.md) aims to remove the influence of specified records, using a model retrained without them as the reference. DynFrs achieves exact unlearning in random forests by limiting each record to a subset of trees and rebuilding subtrees on demand. For models trained by gradient methods, online certified unlearning uses corrections computed along the training trajectory and noise calibrated to an error bound.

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
