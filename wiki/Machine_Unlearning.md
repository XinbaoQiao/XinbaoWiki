---
type: Research topic
title: Machine Unlearning
description: >-
  How to remove the influence of training data while limiting the cost of
  updating a model.
tags:
  - en
  - research
  - topic
  - research-topic
  - machine-unlearning
timestamp: '2026-05-05T22:09:30+08:00'
modified: '2026-12-26T05:15:43.579Z'
content_hash: 'sha256:83b8ca2412e3239cfb8fe6407461e917f245c023126a9551e6118a61ff9c7cd0'
reviewed_at: '2026-12-26T05:16:17.711Z'
review_due: '2027-06-24'
name: Machine Unlearning
summary: >-
  How to remove the influence of training data while limiting the cost of
  updating a model.
occupation: Research topic
image: /topics/machine-unlearning.webp?v=ab6869c13b2b
image_alt: >-
  Tweezers lift a red triangle from a mesh of teal nodes. Its dashed connections
  fade while the surrounding links remain.
image_caption: Unlearning aims to reduce a selected sample’s influence on a trained model.
---
**Machine Unlearning** studies how to remove, reduce, or correct the effect of selected training data after a model has already been trained. It addresses both privacy and data-centric systems questions: an unlearning method must say what it removes, how faithfully it approximates retraining, and how much computation or latency is saved.[^unlearning]

## Introduction

The topic covers post-training data operations: certified deletion, exact removal in tree ensembles, and continuous reweighting for fairness or robustness correction. The shared question is whether a trained system can be revised after deployment without simply retraining from scratch each time the data record changes.

## Research context

Qiao's research on post-training data operations includes certified deletion, weighted correction, and tree-ensemble updates. It is closely connected to [[Data_Centric_Machine_Learning|Data Centric ML]] because the central object is not a new model architecture, but a data operation that changes model behavior. It also connects to [[Trustworthy_AI|Trustworthy AI]], since deletion requests, fairness corrections, and robustness interventions are forms of governance over a trained system.

## Publications

| Paper | Venue/status |
| --- | --- |
| [[Hessian_Free_Online_Certified_Unlearning|Hessian-Free Online Certified Unlearning]] | ICLR 2025, 24-28 April 2025, Singapore. |
| [[DynFrs|DynFrs: An Efficient Framework for Machine Unlearning in Random Forest]] | ICLR 2025, 24-28 April 2025, Singapore. |
| [[Soft_Weighted_Machine_Unlearning|Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness]] | AAAI 2026, 20-27 January 2026, Singapore. |

## Connection to Qiao's work

Qiao's unlearning papers cover complementary settings. [[Hessian_Free_Online_Certified_Unlearning|Hessian-Free Online Certified Unlearning]] targets certified updates for convex objectives without explicit Hessian inversion. [[Soft_Weighted_Machine_Unlearning|Beyond Binary Erasure]] generalizes deletion from binary remove-or-keep actions to continuous weights for fairness and robustness. [[DynFrs|DynFrs: An Efficient Framework for Machine Unlearning in Random Forest]] studies exact and efficient update mechanisms for random forests. Together they define an arc from mathematical certification to practical low-latency model maintenance.

## See also

- [[Certified_Data_Removal]]
- [[Influence_Functions]]
- [[Fairness_and_Robustness]]
- [[Random_Forest]]
- [[Publications]]

[^unlearning]: A widely cited formulation is Bourtoule et al., "Machine Unlearning", IEEE Symposium on Security and Privacy 2021, which introduced SISA-style sharded, isolated, sliced, and aggregated training as a practical route to deletion.
