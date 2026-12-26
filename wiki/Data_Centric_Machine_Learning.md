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
name: Data-centric machine learning
summary: 'How generating, selecting and removing examples changes what a model learns.'
aliases:
  - Data-Centric Machine Learning
  - Data lifecycle
  - Data selection and weighting
occupation: Research topic
image: /topics/data-centric-ml.webp?v=5763eb4c7aaa
image_alt: >-
  A magnifying glass highlights a sample on the curved boundary between teal
  circles and orange triangles.
image_caption: >-
  Inside the lens, larger marks mean higher sample weights. Hollow marks have
  zero weight.
research_parent: Research
short_title: Data-centric ML
show_summary: false
---
**Data-centric machine learning** studies how the choice of training examples affects a model. The same record may be valuable because it is rare, receive little weight because it looks unusual, and later need to be removed at its owner’s request.

## The data lifecycle

1. **[[Synthetic_Data_and_Model_Collapse|Data generation]]** If each new model trains on examples produced by its predecessor, which patterns survive repeated rounds of filtering?
2. **[[Data_Selection|Selecting and weighting examples]]** How can a learner keep informative observations when it has a limited budget for training or communication?
3. **[[Machine_Unlearning|Data deletion and unlearning]]** After a deletion request, which parts of the trained model need to change? How can the result be checked against retraining?

## When a rare example looks like an error

A local filter has a blind spot. It can tell how closely a new example resembles the records it has seen, but it may have seen very few examples of a perfectly valid case. [[Collaborative_Evaluation|Comparing evidence across sites]] can help distinguish an unfamiliar observation from an error. The cost of gathering that evidence links this problem to [[AI_and_Networks|AI and networks]].

## Changing a trained model

Removing a record from storage leaves the model’s parameters unchanged. Qiao’s work on [[Hessian_Free_Online_Certified_Unlearning|certified removal]] and [[DynFrs|random forests]] studies how to update the model itself. [[Soft_Weighted_Machine_Unlearning|Soft-weighted unlearning]] addresses a related decision, how far to reduce an example’s influence when the goal is to improve fairness or robustness.

## Publications

| Paper | Conference |
| --- | --- |
| [[Hessian_Free_Online_Certified_Unlearning|Hessian-Free Online Certified Unlearning]] | ICLR 2025, 24-28 April 2025, Singapore. |
| [[DynFrs|DynFrs: An Efficient Framework for Machine Unlearning in Random Forest]] | ICLR 2025, 24-28 April 2025, Singapore. |
| [[Soft_Weighted_Machine_Unlearning|Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness]] | AAAI 2026, 20-27 January 2026, Singapore. |
| [[When_Sample_Selection_Bias_Precipitates_Model_Collapse|When Sample Selection Bias Precipitates Model Collapse]] | ICML 2026, 6-11 July 2026, Seoul. |

## See also

- [[Sample_Selection_Bias|Sample selection bias]]
- [[Influence_Functions|Influence functions]]
- [[Fairness_and_Robustness|Fairness and robustness]]
