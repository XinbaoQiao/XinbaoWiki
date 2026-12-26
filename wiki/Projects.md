---
type: Project overview
title: Research projects
description: >-
  From computing a shared distribution across a network to testing how language
  models respond to peer advice.
tags:
  - en
  - project
  - overview
  - project-overview
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-26T12:02:04.277Z'
content_hash: 'sha256:838863f8cfb23caff0b94871e96d645c2a38c9e29e3fce2c1a13899bdbdd2eeb'
reviewed_at: '2026-12-26T12:02:47.133Z'
review_due: '2027-03-26'
name: Research projects
summary: >-
  From computing a shared distribution across a network to testing how language
  models respond to peer advice.
occupation: Project overview
show_summary: false
---
Xinbao Qiao’s projects examine how a change in the available evidence alters a model’s predictions. The evidence can be a message from a neighbor, a training record, or an explanation from another model.

## Distributed Wasserstein barycenters

Each site has its own observations. Where should it place a small set of points that also represents the other sites? In [[Decentralized_Free_Support_Wasserstein_Barycenter|Decentralized Free-Support Wasserstein Barycenter]], neighboring nodes exchange updated point locations. The experiments measure the quality of the network average separately from agreement among the nodes.

[[Distributed_Wasserstein_Barycenter|How the reference is computed]] · [Code on GitHub](https://github.com/XinbaoQiao/Decentralized-Free-Support-Wasserstein-Barycenter)

## Synthetic data verification

A filter can discard unfamiliar examples even when they are valid. [[When_Sample_Selection_Bias_Precipitates_Model_Collapse|When Sample Selection Bias Precipitates Model Collapse]] follows the effect over successive generations. The study compares verification based on a single site’s data with [[Collaborative_Evaluation|evaluation across sites]].

## Machine unlearning

Different training procedures leave different traces of an example. Three projects examine what can be changed after training.

- [[Hessian_Free_Online_Certified_Unlearning|Hessian-Free Online Certified Unlearning]] uses information from the training trajectory to process deletion requests as they arrive.
- [[DynFrs|DynFrs]] updates a random forest and postpones some recomputation until a prediction needs it.
- [[Soft_Weighted_Machine_Unlearning|Beyond Binary Erasure]] changes sample weights continuously to study trade-offs between utility, fairness and robustness.

## Evidence in language model decisions

In [[Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models|Illusory Pattern Perception]], the question is whether a model infers a relationship from chance observations. In [[EviCon|EviCon]], another model offers advice. The authors track when that advice corrects an error and when it overturns a correct answer. Both studies concern [[LLM_Reliability|the quality of evidence behind an answer]].

[[Research|Research areas]] · [[Publications|Papers and resources]]
