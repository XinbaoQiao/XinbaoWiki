---
type: Project overview
title: Research projects
description: >-
  Research on distributed estimation, verification of generated data, model
  updates and evidence in language models.
tags:
  - en
  - project
  - overview
  - project-overview
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-26T13:47:48.084Z'
content_hash: 'sha256:3798c4873e0b0991c186977da4e87a85e8a8a113fada6cbe6a9210670f35a551'
reviewed_at: '2026-12-26T13:47:49.947Z'
review_due: '2027-03-26'
language: en
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-26T13:47:49.947Z'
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
Xinbao Qiao and his collaborators study what changes when a device receives new information, a training record is withdrawn or a model hears a second opinion.

## Estimating a Wasserstein barycenter across a network

How can sites agree on a [reference distribution](./Distributed_Wasserstein_Barycenter.md) without pooling their observations? Each site maintains representative points and exchanges their locations with its neighbors. The project tracks two outcomes separately, the quality of the network average and the disagreement between individual estimates.

- [Decentralized Free-Support Wasserstein Barycenter](./Decentralized_Free_Support_Wasserstein_Barycenter.md) · [Code on GitHub](https://github.com/XinbaoQiao/Decentralized-Free-Support-Wasserstein-Barycenter)

## Verifying synthetic data over successive generations

When [generated examples](./Synthetic_Data_and_Model_Collapse.md) return to the training set, a verifier’s decisions can persist for generations. The study compares filters based on local observations with [verification across sites](./Collaborative_Evaluation.md) and traces which rare cases survive.

- [When Sample Selection Bias Precipitates Model Collapse](./When_Sample_Selection_Bias_Precipitates_Model_Collapse.md)

## Updating a trained model after a deletion request

A model may receive many [deletion requests](./Machine_Unlearning.md) over its lifetime. The first two studies ask which parts of the training process a model needs to revisit and how to compare the update with retraining. The third examines partial changes in influence and their consequences for [fairness and robustness](./Fairness_and_Robustness.md).

- [Hessian-Free Online Certified Unlearning](./Hessian_Free_Online_Certified_Unlearning.md)
- [DynFrs: An Efficient Framework for Machine Unlearning in Random Forest](./DynFrs.md)
- [Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness](./Soft_Weighted_Machine_Unlearning.md)

## Testing language models with noise and peer advice

Two studies of [language model reliability](./LLM_Reliability.md) isolate different sources of error. One tests whether a model sees structure in random observations. The other varies the quality of a peer’s advice and counts corrections and losses of correct answers separately.

- [Illusory Pattern Perception Drives Spurious Inference in Large Language Models](./Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models.md)
- [EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems](./EviCon.md)

[Research areas](./Research.md) · [Papers and resources](./Publications.md)
