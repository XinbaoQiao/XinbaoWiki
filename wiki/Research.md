---
type: Research overview
title: Research
description: >-
  Xinbao Qiao's research on data-centric machine learning, AI and networks, and
  trustworthy AI.
tags:
  - en
  - research
  - overview
  - research-overview
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-18T03:54:15.096Z'
content_hash: 'sha256:6e28bede4a18a73f45ef39c9ac16103837b13e7cbee59839701ebacf72174545'
reviewed_at: '2026-12-18T03:54:30.340Z'
review_due: '2027-03-18'
name: Research
summary: >-
  Xinbao Qiao's research on data-centric machine learning, AI and networks, and
  trustworthy AI.
occupation: Research overview
---
Xinbao Qiao studies [[Data_Centric_Machine_Learning|data-centric machine learning]] and [[AI_and_Networks|AI and networks]], including how AI can improve networks and how networks can support AI.

## Research thesis

His research combines theory and system design to make AI more reliable, interpretable, and controllable across heterogeneous environments with limited computation and communication. It follows data through three stages:

1. **Acquire data:** Generate synthetic data and assess its effects on quality, privacy, and generalization.
2. **Use data:** Model data and design collaborative optimization and distributed or federated learning systems.
3. **Delete data:** Measure how training data influence models and study how to honor removal requests while preserving performance and privacy.

## AI and networks

In [[AI_and_Networks|AI and networks]], his doctoral work connects decentralized learning, data pruning, and collaborative evaluation. For example, [[Distributed_Wasserstein_Barycenter|distributed Wasserstein barycenters]] combine local distributions into a shared reference without pooling raw data.

[[Decentralized_Free_Support_Wasserstein_Barycenter|Decentralized Free-Support Wasserstein Barycenter]], accepted at ICLR 2027, learns movable support points from data held across a network. It distinguishes the communication needed for a good shared barycenter from the communication needed for local copies to agree.

## Machine unlearning

[[Machine_Unlearning]] studies certified data removal and low-cost update mechanisms after deletion requests. Related work includes [[Hessian_Free_Online_Certified_Unlearning|Hessian-Free Online Certified Unlearning]], [[Soft_Weighted_Machine_Unlearning|Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness]], [[DynFrs|DynFrs: An Efficient Framework for Machine Unlearning in Random Forest]], [[Influence_Functions]], and [[Certified_Data_Removal]].

## Synthetic data

[[Synthetic_Data_and_Model_Collapse|Synthetic Data]] studies recursive synthetic-data training, [[Data_Selection]], [[Sample_Selection_Bias]], [[Model_Collapse]], and collaborative mitigation in low-resource [[Data_Silos|data silos]]. The central paper is [[When_Sample_Selection_Bias_Precipitates_Model_Collapse]], which frames model collapse as especially risky when real-data coverage is scarce or fragmented.

## LLM reliability

Research on [[LLM_Reliability|LLM reliability]] asks whether model responses remain grounded in adequate evidence. The NeurIPS 2026 paper [[Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models|Illusory Pattern Perception Drives Spurious Inference in Large Language Models]] uses three psychological tasks to compare illusory pattern perception in LLMs and humans.

[[EviCon|EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems]], accepted at ICLR 2027, examines when peer evidence helps or misleads language models in multi-agent discussions.

## Data centric ML and trustworthy AI

[[Data_Centric_Machine_Learning|Data Centric ML]] covers data selection, valuation, filtering, and evaluation. [[Trustworthy_AI]] connects unlearning, fairness, robustness, privacy, security, interpretability, and reliability.

## Geometry and distributed learning

[[Wasserstein_Geometry]], [[Distributed_Wasserstein_Barycenter]], and [[Distributed_Learning]] provide tools for collaborative evaluation, optimal-transport proxies, decentralized data access, and distributional references for networked AI systems.
