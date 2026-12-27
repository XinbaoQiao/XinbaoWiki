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
name: Data-Centric Machine Learning
summary: 'The effects of data acquisition, use and deletion on model behavior.'
aliases:
  - Data-Centric Machine Learning
  - Data lifecycle
  - Data selection and weighting
occupation: Research area
image: /topics/data-centric-ml.webp?v=5763eb4c7aaa
image_alt: >-
  A magnifying glass highlights a sample on the curved boundary between teal
  circles and orange triangles.
image_caption: >-
  Inside the lens, larger marks mean higher sample weights. Hollow marks have
  zero weight.
research_parent: Research
short_title: Data-Centric Machine Learning
show_summary: false
---
**Data-Centric Machine Learning** studies how decisions about training data affect a model’s behavior. [[Xinbao_Qiao|Xinbao Qiao]] examines how examples enter a training set, how they shape predictions and what it takes to remove their influence.

## Data Acquisition

[[Synthetic_Data|Synthetic data generation]] can supplement scarce observations, but the quality of generated examples matters for privacy and generalization. A filter trained on local records may reject a valid example of a rare event. [[Collaborative_Evaluation|Evidence from other sites]] can help distinguish unfamiliar cases from errors. Repeatedly excluding rare cases narrows the range of examples available for later training and can contribute to [[Synthetic_Data_and_Model_Collapse|model collapse]].

## Data Use

[[Data_Selection|Selection and weighting]] determine which records enter training and how much each contributes. In a distributed system, [[AI_and_Networks|network conditions]] also limit the information devices can share and how often they can exchange updates. These constraints shape the design of collaborative learning algorithms.

## Data Deletion

Deleting a record from storage leaves the trained model unchanged. [[Machine_Unlearning|Machine unlearning]] aims to remove its influence without retraining the entire model. Research on certified removal and random forests examines the cost and guarantees of these updates. Soft-weighted unlearning examines how retaining part of a record’s influence affects fairness and robustness.

## Publications

| Paper | Conference |
| --- | --- |
| [[When_Sample_Selection_Bias_Precipitates_Model_Collapse|When Sample Selection Bias Precipitates Model Collapse]] | [ICML 2026](https://icml.cc/Conferences/2026), 6-11 July 2026, Seoul, South Korea. |
| [[Soft_Weighted_Machine_Unlearning|Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness]] | [AAAI 2026](https://aaai.org/conference/aaai/aaai-26/), 20-27 January 2026, Singapore. |
| [[Hessian_Free_Online_Certified_Unlearning|Hessian-Free Online Certified Unlearning]] | [ICLR 2025](https://iclr.cc/Conferences/2025), 24-28 April 2025, Singapore. |
| [[DynFrs|DynFrs: An Efficient Framework for Machine Unlearning in Random Forest]] | [ICLR 2025](https://iclr.cc/Conferences/2025), 24-28 April 2025, Singapore. |

## See also

- [[Sample_Selection_Bias|Sample selection bias]]
- [[Influence_Functions|Influence functions]]
