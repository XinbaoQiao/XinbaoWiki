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
**Data-Centric Machine Learning** studies how decisions about training data affect a model’s behavior. Xinbao Qiao studies data acquisition, data use and data deletion across the lifecycle of a model.

## Data Acquisition

Qiao studies how [[Synthetic_Data|synthetic data generation]] affects data quality, privacy and generalization. A local filter can measure the similarity of an example to familiar cases, but may have seen very few valid examples of a rare event. When other sites have seen similar cases, [[Collaborative_Evaluation|collaborative evaluation]] can help the filter recognize a rare but valid example. Repeated rejection of rare cases can narrow the coverage of later training sets and contribute to [[Synthetic_Data_and_Model_Collapse|model collapse]].

## Data Use

Qiao studies data modeling, collaborative optimization and learning system design. [[Data_Selection|Selection and weighting]] determine which records enter training and their relative contributions. When data reside on different devices, [[AI_and_Networks|network conditions]] also affect which information the devices can share and how often they can exchange updates.

## Data Deletion

Qiao studies the costs and guarantees of [[Machine_Unlearning|machine unlearning]]. Removing a record from storage leaves the model’s parameters unchanged. His studies of certified removal and random forests examine the updates needed to remove the record’s influence. Soft-weighted unlearning studies the effects of retaining part of a sample’s influence on fairness or robustness.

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
