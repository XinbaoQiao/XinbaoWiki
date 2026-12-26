---
type: Research topic
title: Machine Unlearning
description: What must a trained model recompute when a record is withdrawn?
tags:
  - en
  - research
  - topic
  - research-topic
  - machine-unlearning
timestamp: '2026-05-05T22:09:30+08:00'
modified: '2026-12-26T12:02:04.269Z'
content_hash: 'sha256:a1bb66293199a09de53c1c5ad9586a0270ea5d5f256e119a73f7a9f58cc99d2e'
reviewed_at: '2026-12-26T12:02:47.133Z'
review_due: '2027-06-24'
name: Machine Unlearning
summary: What must a trained model recompute when a record is withdrawn?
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
**Machine unlearning** aims to remove the effect of specified training examples from a model. A useful reference is the model that would have been trained on the remaining data. For a randomized training procedure, the comparison may concern the distributions of possible models.[^unlearning]

## What must change after deletion?

A record can affect many parameters in a differentiable model. In a [[Random_Forest|random forest]], it may change a split and every prediction below that split. The training procedure determines which computations can be reused.

## Three approaches to updating a model

- [[Hessian_Free_Online_Certified_Unlearning|Hessian-Free Online Certified Unlearning]] bounds the error of an approximate update under stated assumptions. It avoids explicitly inverting the Hessian for each request.
- [[DynFrs]] reorganizes training and updates in a random forest. Delaying work can make a deletion faster, so the cost of later predictions matters too.
- [[Soft_Weighted_Machine_Unlearning|Soft-weighted unlearning]] lets a sample retain some influence. This makes it possible to study how different weights affect [[Fairness_and_Robustness|fairness and robustness]]. A partial reduction does not satisfy a request for complete deletion.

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
