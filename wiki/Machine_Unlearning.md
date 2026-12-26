---
type: Research topic
title: Machine Unlearning
description: >-
  How to remove the effect of training records, verify the result and account
  for work deferred to later predictions.
tags:
  - en
  - research
  - machine-unlearning
  - topic
  - research-topic
timestamp: '2026-05-05T22:09:30+08:00'
modified: '2026-12-26T13:35:38.618Z'
content_hash: 'sha256:ce837f4c6531d3f97d23bf09a07e0d63cda0a6468412232005f642d69708ef09'
reviewed_at: '2026-12-26T13:35:40.372Z'
review_due: '2027-06-24'
name: Machine Unlearning
summary: >-
  How to remove the effect of training records, verify the result and account
  for work deferred to later predictions.
occupation: Research topic
image: /topics/machine-unlearning.webp?v=ab6869c13b2b
image_alt: >-
  Tweezers lift a red triangle from a mesh of teal nodes. Its dashed connections
  fade while the surrounding links remain.
image_caption: Unlearning aims to reduce a selected sample’s influence on a trained model.
research_parent: Data_Centric_Machine_Learning
short_title: Machine unlearning
show_summary: false
---
**Machine unlearning** studies how to remove the effects of selected training examples from a model. Deleting a record from storage leaves the model it helped train unchanged. The challenge is to identify which parts of the training process need to be revisited.[^unlearning]

## What should count as removal?

A natural reference is a model trained from scratch on the remaining data. If training is randomized, even two fresh runs can differ. An unlearning guarantee may therefore compare distributions of possible models. [[Certified_Data_Removal|Certified removal]] specifies the assumptions and tolerance of that comparison.

## When does the work take place?

A record can affect many parameters in a differentiable model. In a [[Random_Forest|random forest]], it may change a split and alter the entire subtree. Storing intermediate results can save computation later. Deferring an update can also shift work from a deletion request to the next prediction. Both costs matter when requests arrive repeatedly.

## Representative research

- [[Hessian_Free_Online_Certified_Unlearning|Online certified unlearning]] bounds the error of an approximate update under stated assumptions without explicitly inverting the Hessian for each request.
- [[DynFrs]] reorganizes how random forests are trained and postpones some updates until a prediction needs them.
- [[Soft_Weighted_Machine_Unlearning|Soft-weighted unlearning]] studies partial changes in influence for [[Fairness_and_Robustness|fairness and robustness]]. A partial reduction does not satisfy a request for full removal.

## Publications

| Paper | Conference |
| --- | --- |
| [[Hessian_Free_Online_Certified_Unlearning|Hessian-Free Online Certified Unlearning]] | ICLR 2025, 24-28 April 2025, Singapore. |
| [[DynFrs|DynFrs: An Efficient Framework for Machine Unlearning in Random Forest]] | ICLR 2025, 24-28 April 2025, Singapore. |
| [[Soft_Weighted_Machine_Unlearning|Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness]] | AAAI 2026, 20-27 January 2026, Singapore. |

## See also

- [[Certified_Data_Removal|Certified data removal]]
- [[Influence_Functions|Influence functions]]
- [[Data_Centric_Machine_Learning|Data-centric machine learning]]

[^unlearning]: A widely cited formulation is Bourtoule et al., "Machine Unlearning", IEEE Symposium on Security and Privacy 2021, which introduced SISA-style sharded, isolated, sliced, and aggregated training as a practical route to deletion.
