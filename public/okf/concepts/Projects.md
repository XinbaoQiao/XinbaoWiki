---
type: Project overview
title: Research projects
description: >-
  Projects on distributed estimation, synthetic data verification, training data
  removal and reweighting, and language model judgments.
tags:
  - en
  - project
  - overview
  - project-overview
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-27T05:59:32.169Z'
content_hash: 'sha256:b5ebc6d8d82b96b6f8437486373544b448c03c50fc6b8f2dd1d913254e793516'
reviewed_at: '2026-12-27T05:59:55.442Z'
review_due: '2027-03-27'
language: en
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-27T05:59:55.442Z'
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
Xinbao Qiao and his collaborators study distributed estimation over networks, the verification of synthetic data, the removal and reweighting of training examples, and the reliability of language model judgments.

## Decentralized Wasserstein barycenter estimation

Since 2024, Qiao has studied the role of communication in networked learning. Sites estimate a [reference distribution](./Distributed_Wasserstein_Barycenter.md) by exchanging the positions of representative points with their neighbors. Each site keeps its observations local. The study measures the accuracy of the network average separately from the agreement among sites. [Code on GitHub](https://github.com/XinbaoQiao/Decentralized-Free-Support-Wasserstein-Barycenter)

| Paper | Conference |
| --- | --- |
| [Decentralized Free-Support Wasserstein Barycenter](./Decentralized_Free_Support_Wasserstein_Barycenter.md) | [ICLR 2027](https://iclr.cc/Conferences/2027), 26-30 April 2027, San Francisco, CA, USA. |

## Synthetic data verification in recursive training

In 2025 and 2026, Qiao and his collaborators studied the verification of synthetic data across sites. When [generated examples](./Synthetic_Data_and_Model_Collapse.md) return to the training set, a verifier’s decisions can persist for generations. The study compares filters based on local observations with [verification across sites](./Collaborative_Evaluation.md) and traces which rare cases survive.

| Paper | Conference |
| --- | --- |
| [When Sample Selection Bias Precipitates Model Collapse](./When_Sample_Selection_Bias_Precipitates_Model_Collapse.md) | [ICML 2026](https://icml.cc/Conferences/2026), 6-11 July 2026, Seoul, South Korea. |

## Training data removal and reweighting

From 2023 to 2026, Qiao studied how to remove or adjust the influence of training examples. Online certified unlearning and local updates to random forests reduce the cost of successive [deletion requests](./Machine_Unlearning.md). Soft-weighted unlearning adjusts sample weights to improve [fairness or robustness](./Fairness_and_Robustness.md). The optimization limits the estimated loss in predictive performance. Measuring the actual loss requires held-out data.

| Paper | Conference |
| --- | --- |
| [Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness](./Soft_Weighted_Machine_Unlearning.md) | [AAAI 2026](https://aaai.org/conference/aaai/aaai-26/), 20-27 January 2026, Singapore. |
| [Hessian-Free Online Certified Unlearning](./Hessian_Free_Online_Certified_Unlearning.md) | [ICLR 2025](https://iclr.cc/Conferences/2025), 24-28 April 2025, Singapore. |
| [DynFrs: An Efficient Framework for Machine Unlearning in Random Forest](./DynFrs.md) | [ICLR 2025](https://iclr.cc/Conferences/2025), 24-28 April 2025, Singapore. |

## Evidence and judgment in language models

The [language model reliability](./LLM_Reliability.md) project separates initial judgments from later revisions. One study varied how often a group was mentioned while keeping the proportion of favorable reports constant. Another varied the evidence behind a peer’s advice and tracked both corrections and losses of correct answers.

| Paper | Conference |
| --- | --- |
| [EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems](./EviCon.md) | [ICLR 2027](https://iclr.cc/Conferences/2027), 26-30 April 2027, San Francisco, CA, USA. |
| [Illusory Pattern Perception Drives Spurious Inference in Large Language Models](./Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models.md) | [NeurIPS 2026](https://neurips.cc/Conferences/2026), 6-12 December 2026, Sydney, Australia (main site). |
