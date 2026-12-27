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
name: Research projects
summary: >-
  Projects on distributed estimation, synthetic data verification, training data
  removal and reweighting, and language model judgments.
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
Xinbao Qiao and his collaborators study distributed estimation over networks, the verification of synthetic data, the removal and reweighting of training examples, and the reliability of language model judgments.

## Decentralized Wasserstein barycenter estimation

Since 2024, Qiao has studied the role of communication in networked learning. Sites estimate a [[Distributed_Wasserstein_Barycenter|reference distribution]] by exchanging the positions of representative points with their neighbors. Each site keeps its observations local. The study measures the accuracy of the network average separately from the agreement among sites. [Code on GitHub](https://github.com/XinbaoQiao/Decentralized-Free-Support-Wasserstein-Barycenter)

| Paper | Conference |
| --- | --- |
| [[Decentralized_Free_Support_Wasserstein_Barycenter|Decentralized Free-Support Wasserstein Barycenter]] | [ICLR 2027](https://iclr.cc/Conferences/2027), 26-30 April 2027, San Francisco, CA, USA. |

## Synthetic data verification in recursive training

In 2025 and 2026, Qiao and his collaborators studied the verification of synthetic data across sites. When [[Synthetic_Data_and_Model_Collapse|generated examples]] return to the training set, a verifier’s decisions can persist for generations. The study compares filters based on local observations with [[Collaborative_Evaluation|verification across sites]] and traces which rare cases survive.

| Paper | Conference |
| --- | --- |
| [[When_Sample_Selection_Bias_Precipitates_Model_Collapse|When Sample Selection Bias Precipitates Model Collapse]] | [ICML 2026](https://icml.cc/Conferences/2026), 6-11 July 2026, Seoul, South Korea. |

## Training data removal and reweighting

From 2023 to 2026, Qiao studied how to remove or adjust the influence of training examples. Online certified unlearning and local updates to random forests reduce the cost of successive [[Machine_Unlearning|deletion requests]]. Soft-weighted unlearning adjusts sample weights to improve [[Fairness_and_Robustness|fairness or robustness]]. The optimization limits the estimated loss in predictive performance. Measuring the actual loss requires held-out data.

| Paper | Conference |
| --- | --- |
| [[Soft_Weighted_Machine_Unlearning|Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness]] | [AAAI 2026](https://aaai.org/conference/aaai/aaai-26/), 20-27 January 2026, Singapore. |
| [[Hessian_Free_Online_Certified_Unlearning|Hessian-Free Online Certified Unlearning]] | [ICLR 2025](https://iclr.cc/Conferences/2025), 24-28 April 2025, Singapore. |
| [[DynFrs|DynFrs: An Efficient Framework for Machine Unlearning in Random Forest]] | [ICLR 2025](https://iclr.cc/Conferences/2025), 24-28 April 2025, Singapore. |

## Evidence and judgment in language models

The [[LLM_Reliability|language model reliability]] project separates initial judgments from later revisions. One study varied how often a group was mentioned while keeping the proportion of favorable reports constant. Another varied the evidence behind a peer’s advice and tracked both corrections and losses of correct answers.

| Paper | Conference |
| --- | --- |
| [[EviCon|EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems]] | [ICLR 2027](https://iclr.cc/Conferences/2027), 26-30 April 2027, San Francisco, CA, USA. |
| [[Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models|Illusory Pattern Perception Drives Spurious Inference in Large Language Models]] | [NeurIPS 2026](https://neurips.cc/Conferences/2026), 6-12 December 2026, Sydney, Australia (main site). |
