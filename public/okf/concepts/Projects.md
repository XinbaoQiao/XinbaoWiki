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
language: en
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-26T12:02:47.133Z'
  reviewDue: '2027-03-26'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Projects'
  chunking: markdown-heading-v1
source_ids:
  - src-9c87e838427e2bfd
source_path: wiki/Projects.md
---
Xinbao Qiao’s projects examine how a change in the available evidence alters a model’s predictions. The evidence can be a message from a neighbor, a training record, or an explanation from another model.

## Distributed Wasserstein barycenters

Each site has its own observations. Where should it place a small set of points that also represents the other sites? In [Decentralized Free-Support Wasserstein Barycenter](./Decentralized_Free_Support_Wasserstein_Barycenter.md), neighboring nodes exchange updated point locations. The experiments measure the quality of the network average separately from agreement among the nodes.

[How the reference is computed](./Distributed_Wasserstein_Barycenter.md) · [Code on GitHub](https://github.com/XinbaoQiao/Decentralized-Free-Support-Wasserstein-Barycenter)

## Synthetic data verification

A filter can discard unfamiliar examples even when they are valid. [When Sample Selection Bias Precipitates Model Collapse](./When_Sample_Selection_Bias_Precipitates_Model_Collapse.md) follows the effect over successive generations. The study compares verification based on a single site’s data with [evaluation across sites](./Collaborative_Evaluation.md).

## Machine unlearning

Different training procedures leave different traces of an example. Three projects examine what can be changed after training.

- [Hessian-Free Online Certified Unlearning](./Hessian_Free_Online_Certified_Unlearning.md) uses information from the training trajectory to process deletion requests as they arrive.
- [DynFrs](./DynFrs.md) updates a random forest and postpones some recomputation until a prediction needs it.
- [Beyond Binary Erasure](./Soft_Weighted_Machine_Unlearning.md) changes sample weights continuously to study trade-offs between utility, fairness and robustness.

## Evidence in language model decisions

In [Illusory Pattern Perception](./Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models.md), the question is whether a model infers a relationship from chance observations. In [EviCon](./EviCon.md), another model offers advice. The authors track when that advice corrects an error and when it overturns a correct answer. Both studies concern [the quality of evidence behind an answer](./LLM_Reliability.md).

[Research areas](./Research.md) · [Papers and resources](./Publications.md)
