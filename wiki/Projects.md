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
name: Research projects
summary: >-
  Research projects on distributed learning, synthetic data, machine unlearning
  and language model reliability.
occupation: Project overview
research_projects:
  - id: shared-distribution
    problem: Distributed_Wasserstein_Barycenter
    papers:
      - Decentralized_Free_Support_Wasserstein_Barycenter
    label: Distributed estimation
    heading: Decentralized Wasserstein barycenter estimation
  - id: synthetic-verification
    problem: Synthetic_Data_and_Model_Collapse
    papers:
      - When_Sample_Selection_Bias_Precipitates_Model_Collapse
    label: Synthetic data verification
    heading: Synthetic data verification in recursive training
  - id: training-records
    problem: Machine_Unlearning
    papers:
      - Hessian_Free_Online_Certified_Unlearning
      - DynFrs
      - Soft_Weighted_Machine_Unlearning
    label: Removal and reweighting
    heading: Training data removal and reweighting
  - id: model-evidence
    problem: LLM_Reliability
    papers:
      - >-
        Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models
      - EviCon
    label: Language model judgments
    heading: Evidence and judgment in language models
show_summary: false
---
[[Xinbao_Qiao|Xinbao Qiao]] and his collaborators study distributed learning, the selection and removal of training data, and the reliability of language model judgments.

## Decentralized Wasserstein barycenter estimation

Since 2024, the team has studied how to estimate a [[Distributed_Wasserstein_Barycenter|Wasserstein barycenter]] when observations remain distributed across sites. Its Interpolation-Then-Gossip algorithm combines local optimal transport with neighbor averaging to optimize support locations. The analysis distinguishes the transport cost of the average estimate from disagreement among nodes and bounds the latter as a function of communication rounds. [Code on GitHub](https://github.com/XinbaoQiao/Decentralized-Free-Support-Wasserstein-Barycenter)

| Paper | Conference |
| --- | --- |
| [[Decentralized_Free_Support_Wasserstein_Barycenter|Decentralized Free-Support Wasserstein Barycenter]] | [ICLR 2027](https://iclr.cc/Conferences/2027), 26-30 April 2027, San Francisco, CA, USA. |

## Synthetic data verification in recursive training

In 2025 and 2026, the team studied how selection bias accumulates during [[Synthetic_Data_and_Model_Collapse|recursive training on synthetic data]]. An analysis under Gaussian assumptions characterized the loss of diversity under biased selection. In image experiments with different class proportions across sites, a [[Collaborative_Evaluation|shared reference distribution]] constructed from multiple sites mitigated this loss.

| Paper | Conference |
| --- | --- |
| [[When_Sample_Selection_Bias_Precipitates_Model_Collapse|When Sample Selection Bias Precipitates Model Collapse]] | [ICML 2026](https://icml.cc/Conferences/2026), 6-11 July 2026, Seoul, South Korea. |

## Training data removal and reweighting

Between 2023 and 2026, the team developed methods for [[Machine_Unlearning|removing individual training examples]] and for modifying their influence. Precomputed parameter corrections enable certified online removal, while selective subtree reconstruction supports exact unlearning in random forests. To improve [[Fairness_and_Robustness|fairness or adversarial robustness]], the team optimized continuous sample weights under a constraint on estimated utility loss.

| Paper | Conference |
| --- | --- |
| [[Soft_Weighted_Machine_Unlearning|Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness]] | [AAAI 2026](https://aaai.org/conference/aaai/aaai-26/), 20-27 January 2026, Singapore. |
| [[Hessian_Free_Online_Certified_Unlearning|Hessian-Free Online Certified Unlearning]] | [ICLR 2025](https://iclr.cc/Conferences/2025), 24-28 April 2025, Singapore. |
| [[DynFrs|DynFrs: An Efficient Framework for Machine Unlearning in Random Forest]] | [ICLR 2025](https://iclr.cc/Conferences/2025), 24-28 April 2025, Singapore. |

## Evidence and judgment in language models

The [[LLM_Reliability|language model reliability]] project studies errors in individual judgments and their propagation among agents. The team combined human–model comparisons with interventions on internal model features to study how frequency affects perceived associations. For multi-agent decisions, the team developed EviCon to measure the benefits and harms of peer advice and ARBITER to reduce harmful conformity.

| Paper | Conference |
| --- | --- |
| [[EviCon|EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems]] | [ICLR 2027](https://iclr.cc/Conferences/2027), 26-30 April 2027, San Francisco, CA, USA. |
| [[Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models|Illusory Pattern Perception Drives Spurious Inference in Large Language Models]] | [NeurIPS 2026](https://neurips.cc/Conferences/2026), 6-12 December 2026, Sydney, Australia (main site). |
