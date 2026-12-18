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
language: en
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-18T03:54:30.340Z'
  reviewDue: '2027-03-18'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Research'
  chunking: markdown-heading-v1
source_ids: []
source_path: wiki/Research.md
---
Xinbao Qiao studies [data-centric machine learning](./Data_Centric_Machine_Learning.md) and [AI and networks](./AI_and_Networks.md), including how AI can improve networks and how networks can support AI.

## Research thesis

His research combines theory and system design to make AI more reliable, interpretable, and controllable across heterogeneous environments with limited computation and communication. It follows data through three stages:

1. **Acquire data:** Generate synthetic data and assess its effects on quality, privacy, and generalization.
2. **Use data:** Model data and design collaborative optimization and distributed or federated learning systems.
3. **Delete data:** Measure how training data influence models and study how to honor removal requests while preserving performance and privacy.

## AI and networks

In [AI and networks](./AI_and_Networks.md), his doctoral work connects decentralized learning, data pruning, and collaborative evaluation. For example, [distributed Wasserstein barycenters](./Distributed_Wasserstein_Barycenter.md) combine local distributions into a shared reference without pooling raw data.

[Decentralized Free-Support Wasserstein Barycenter](./Decentralized_Free_Support_Wasserstein_Barycenter.md), accepted at ICLR 2027, learns movable support points from data held across a network. It distinguishes the communication needed for a good shared barycenter from the communication needed for local copies to agree.

## Machine unlearning

[Machine Unlearning](./Machine_Unlearning.md) studies certified data removal and low-cost update mechanisms after deletion requests. Related work includes [Hessian-Free Online Certified Unlearning](./Hessian_Free_Online_Certified_Unlearning.md), [Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness](./Soft_Weighted_Machine_Unlearning.md), [DynFrs: An Efficient Framework for Machine Unlearning in Random Forest](./DynFrs.md), [Influence Functions](./Influence_Functions.md), and [Certified Data Removal](./Certified_Data_Removal.md).

## Synthetic data

[Synthetic Data](./Synthetic_Data_and_Model_Collapse.md) studies recursive synthetic-data training, [Data Selection](./Data_Selection.md), [Sample Selection Bias](./Sample_Selection_Bias.md), [Model Collapse](./Model_Collapse.md), and collaborative mitigation in low-resource [data silos](./Data_Silos.md). The central paper is [When Sample Selection Bias Precipitates Model Collapse](./When_Sample_Selection_Bias_Precipitates_Model_Collapse.md), which frames model collapse as especially risky when real-data coverage is scarce or fragmented.

## LLM reliability

Research on [LLM reliability](./LLM_Reliability.md) asks whether model responses remain grounded in adequate evidence. The NeurIPS 2026 paper [Illusory Pattern Perception Drives Spurious Inference in Large Language Models](./Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models.md) uses three psychological tasks to compare illusory pattern perception in LLMs and humans.

[EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems](./EviCon.md), accepted at ICLR 2027, examines when peer evidence helps or misleads language models in multi-agent discussions.

## Data centric ML and trustworthy AI

[Data Centric ML](./Data_Centric_Machine_Learning.md) covers data selection, valuation, filtering, and evaluation. [Trustworthy AI](./Trustworthy_AI.md) connects unlearning, fairness, robustness, privacy, security, interpretability, and reliability.

## Geometry and distributed learning

[Wasserstein Geometry](./Wasserstein_Geometry.md), [Distributed Wasserstein Barycenter](./Distributed_Wasserstein_Barycenter.md), and [Distributed Learning](./Distributed_Learning.md) provide tools for collaborative evaluation, optimal-transport proxies, decentralized data access, and distributional references for networked AI systems.
