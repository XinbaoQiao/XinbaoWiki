---
type: Research topic
title: Machine Unlearning
description: >-
  Machine unlearning aims to remove a record’s influence from a trained model.
  Retraining on the remaining data provides a benchmark.
tags:
  - en
  - research
  - machine-unlearning
  - topic
  - research-topic
timestamp: '2026-05-05T22:09:30+08:00'
modified: '2026-12-27T14:25:16.705Z'
content_hash: 'sha256:12305b0ca515ef4a77a203ce2ef51e9a78c9b4c5f0ef00b217ad31cfd3e712b1'
reviewed_at: '2026-12-27T14:25:37.748Z'
review_due: '2027-06-25'
name: Machine Unlearning
summary: >-
  Machine unlearning aims to remove a record’s influence from a trained model.
  Retraining on the remaining data provides a benchmark.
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

## Criteria for data removal

A natural reference is a model trained from scratch on the remaining data. If training is randomized, even two fresh runs can differ. An unlearning guarantee may therefore compare distributions of possible models. [[Certified_Data_Removal|Certified removal]] specifies the assumptions and tolerance of that comparison.

## Training and deletion costs

A record can affect many parameters in a differentiable model. In a [[Random_Forest|random forest]], it may change a split and alter the entire subtree. Storing intermediate results can save computation later. Deferring an update can also shift work from a deletion request to the next prediction. Both costs matter when requests arrive repeatedly.

## Representative research

**Removing specified records.** The online certified unlearning method precomputes per-example corrections along the training trajectory and calibrates noise to a bound on approximation error. For random forests, DynFrs reduces the cost of exact unlearning by restricting each record to a subset of trees and rebuilding subtrees on demand.

**Adjusting sample weights.** To improve [[Fairness_and_Robustness|fairness or robustness]], soft-weighted unlearning raises or lowers weights according to each example’s effect. It usually preserved more predictive utility than removal in the tasks studied. A downweighted record can still influence the model.

| Paper | Conference |
| --- | --- |
| [[Soft_Weighted_Machine_Unlearning|Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness]] | [AAAI 2026](https://aaai.org/conference/aaai/aaai-26/), 20-27 January 2026, Singapore. |
| [[Hessian_Free_Online_Certified_Unlearning|Hessian-Free Online Certified Unlearning]] | [ICLR 2025](https://iclr.cc/Conferences/2025), 24-28 April 2025, Singapore. |
| [[DynFrs|DynFrs: An Efficient Framework for Machine Unlearning in Random Forest]] | [ICLR 2025](https://iclr.cc/Conferences/2025), 24-28 April 2025, Singapore. |

## See also

- [[Influence_Functions|Influence functions]]

[^unlearning]: A widely cited formulation is Bourtoule et al., "Machine Unlearning", IEEE Symposium on Security and Privacy 2021, which introduced SISA-style sharded, isolated, sliced, and aggregated training as a practical route to deletion.
