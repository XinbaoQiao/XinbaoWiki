---
type: Project overview
title: Research projects
description: >-
  Research projects on distributed learning, synthetic data, machine unlearning
  and language model reliability.
tags:
  - en
  - project
  - overview
  - project-overview
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-27T14:25:16.710Z'
content_hash: 'sha256:46d83aa92f53c0d853670c9533ba491dba4bbc116f7b583d667055494727ac6a'
reviewed_at: '2026-12-27T14:25:37.748Z'
review_due: '2027-03-27'
language: en
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-27T14:25:37.748Z'
  reviewDue: '2027-03-27'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Projects'
  chunking: markdown-heading-v1
source_ids:
  - src-508cc93a8723d9eb
  - src-766234e11681dad2
  - src-998b6c4324199ad3
  - src-9c87e838427e2bfd
  - src-b005562340a1c871
  - src-ea6243f5808c707b
source_path: wiki/Projects.md
---
[Xinbao Qiao](./Xinbao_Qiao.md) and his collaborators study distributed learning, the selection and removal of training data, and the reliability of language model judgments.

## Decentralized Wasserstein barycenter estimation

Since 2024, the team has studied how to estimate a [Wasserstein barycenter](./Distributed_Wasserstein_Barycenter.md) when observations remain distributed across sites. Its Interpolation-Then-Gossip algorithm combines local optimal transport with neighbor averaging to optimize support locations. The analysis distinguishes the transport cost of the average estimate from disagreement among nodes and bounds the latter as a function of communication rounds. [Code on GitHub](https://github.com/XinbaoQiao/Decentralized-Free-Support-Wasserstein-Barycenter)

| Paper | Conference |
| --- | --- |
| [Decentralized Free-Support Wasserstein Barycenter](./Decentralized_Free_Support_Wasserstein_Barycenter.md) | [ICLR 2027](https://iclr.cc/Conferences/2027), 26-30 April 2027, San Francisco, CA, USA. |

## Synthetic data verification in recursive training

In 2025 and 2026, the team studied how selection bias accumulates during [recursive training on synthetic data](./Synthetic_Data_and_Model_Collapse.md). An analysis under Gaussian assumptions characterized the loss of diversity under biased selection. In image experiments with different class proportions across sites, a [shared reference distribution](./Collaborative_Evaluation.md) constructed from multiple sites mitigated this loss.

| Paper | Conference |
| --- | --- |
| [When Sample Selection Bias Precipitates Model Collapse](./When_Sample_Selection_Bias_Precipitates_Model_Collapse.md) | [ICML 2026](https://icml.cc/Conferences/2026), 6-11 July 2026, Seoul, South Korea. |

## Training data removal and reweighting

Between 2023 and 2026, the team developed methods for [removing individual training examples](./Machine_Unlearning.md) and for modifying their influence. Precomputed parameter corrections enable certified online removal, while selective subtree reconstruction supports exact unlearning in random forests. To improve [fairness or adversarial robustness](./Fairness_and_Robustness.md), the team optimized continuous sample weights under a constraint on estimated utility loss.

| Paper | Conference |
| --- | --- |
| [Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness](./Soft_Weighted_Machine_Unlearning.md) | [AAAI 2026](https://aaai.org/conference/aaai/aaai-26/), 20-27 January 2026, Singapore. |
| [Hessian-Free Online Certified Unlearning](./Hessian_Free_Online_Certified_Unlearning.md) | [ICLR 2025](https://iclr.cc/Conferences/2025), 24-28 April 2025, Singapore. |
| [DynFrs: An Efficient Framework for Machine Unlearning in Random Forest](./DynFrs.md) | [ICLR 2025](https://iclr.cc/Conferences/2025), 24-28 April 2025, Singapore. |

## Evidence and judgment in language models

The [language model reliability](./LLM_Reliability.md) project studies errors in individual judgments and their propagation among agents. The team combined human–model comparisons with interventions on internal model features to study how frequency affects perceived associations. For multi-agent decisions, the team developed EviCon to measure the benefits and harms of peer advice and ARBITER to reduce harmful conformity.

| Paper | Conference |
| --- | --- |
| [EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems](./EviCon.md) | [ICLR 2027](https://iclr.cc/Conferences/2027), 26-30 April 2027, San Francisco, CA, USA. |
| [Illusory Pattern Perception Drives Spurious Inference in Large Language Models](./Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models.md) | [NeurIPS 2026](https://neurips.cc/Conferences/2026), 6-12 December 2026, Sydney, Australia (main site). |
