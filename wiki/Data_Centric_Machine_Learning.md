---
type: Research area
title: Data-Centric Machine Learning
description: >-
  The choice of training data shapes what a model learns, whose experience it
  reflects and which influences persist after training.
tags:
  - en
  - research
  - area
  - research-area
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-29T18:52:48.944Z'
content_hash: 'sha256:edfe9ad004d529b5ed6583165de876b190f14c38b24178c7ce6fd465bfeea2fb'
reviewed_at: '2026-12-29T18:53:22.421Z'
review_due: '2027-06-27'
name: Data-Centric Machine Learning
summary: >-
  The choice of training data shapes what a model learns, whose experience it
  reflects and which influences persist after training.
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
A training set reflects choices about what to observe, whose experiences to include and which mistakes to correct. In **Data-Centric Machine Learning**, [[Xinbao_Qiao|Xinbao Qiao]] studies how those choices shape predictions. One long-term aim is to let people revise them throughout a model’s life. A community poorly represented in the original data could then identify what is missing, contribute better evidence and check whether the model now serves it better.

## Data Acquisition

[[Synthetic_Data|Synthetic data generation]] can supplement underrepresented classes in a training set. A filter trained or calibrated on local records alone may reject valid examples that are rare at that site. This bias can accumulate over successive generations of training and accelerate [[Synthetic_Data_and_Model_Collapse|model collapse]]. [[Collaborative_Evaluation|Collaborative evaluation]] combines observations from several sites into a shared reference distribution to reduce local selection bias.

## Data Use

[[Data_Selection|Selection and weighting]] determine how strongly each example influences training. Removing a record may narrow the gap in errors between groups at the cost of lower overall accuracy. Giving it less weight can retain some of its predictive value. Across sites, these decisions also depend on [[AI_and_Networks|what devices can share]].

## Data Deletion

[[Machine_Unlearning|Machine unlearning]] aims to remove the influence of specified records, using a model retrained without them as the reference. DynFrs achieves exact unlearning in random forests by limiting each record to a subset of trees and rebuilding subtrees on demand. For models trained by gradient methods, online certified unlearning uses corrections computed along the training trajectory and noise calibrated to an error bound.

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
