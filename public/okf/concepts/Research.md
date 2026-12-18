---
type: Research overview
title: Research
description: >-
  How the data available to each participant shape what a model learns, how it
  is evaluated, and what it can forget.
tags:
  - en
  - research
  - overview
  - research-overview
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-18T13:24:06.844Z'
content_hash: 'sha256:fb592f18faacee24c413fed059a31f6431a6dc679908a1a8376c1f5bd7062627'
reviewed_at: '2026-12-18T13:25:32.238Z'
review_due: '2027-03-18'
language: en
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-18T13:25:32.238Z'
  reviewDue: '2027-03-18'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Research'
  chunking: markdown-heading-v1
source_ids: []
source_path: wiki/Research.md
---
Xinbao Qiao studies how a learning system can make reliable decisions when each participant sees only part of the data. His work connects [data-centric machine learning](./Data_Centric_Machine_Learning.md) with [AI and networks](./AI_and_Networks.md) through the question of which information participants need to exchange.

## Research thesis

A training example raises different questions at each stage of the data lifecycle.

1. **Data acquisition.** How can a verifier distinguish a rare observation from a faulty synthetic example?
2. **Data use.** What can participants learn together when communication is limited and each keeps its own records?
3. **Data deletion.** How much of a trained model must change when a participant withdraws an example?

## AI and networks

In [AI and networks](./AI_and_Networks.md), his doctoral work connects decentralized learning, data pruning, and collaborative evaluation. For example, [distributed Wasserstein barycenters](./Distributed_Wasserstein_Barycenter.md) combine local distributions into a shared reference without pooling raw data.

[Decentralized Free-Support Wasserstein Barycenter](./Decentralized_Free_Support_Wasserstein_Barycenter.md) (ICLR 2027) separates two goals. The network may already have a useful average estimate while individual nodes still disagree. In the reported experiments, further communication often brought local estimates closer together with little change in the quality of the average.

## Machine unlearning

After a deletion request, [influence functions](./Influence_Functions.md) can help estimate how much a record affected a model. [Certified data removal](./Certified_Data_Removal.md) asks what guarantees an update can provide. Qiao’s [machine unlearning](./Machine_Unlearning.md) research covers [online certified deletion](./Hessian_Free_Online_Certified_Unlearning.md), [random forest updates](./DynFrs.md), and [adjusting sample weights](./Soft_Weighted_Machine_Unlearning.md) to improve fairness and robustness.

## Synthetic data

A verifier working within a single [data silo](./Data_Silos.md) may rarely encounter certain valid examples. If each round of [selection](./Data_Selection.md) excludes them, models trained on the remaining [synthetic data](./Synthetic_Data_and_Model_Collapse.md) can gradually lose the ability to generate them. The [ICML 2026 study](./When_Sample_Selection_Bias_Precipitates_Model_Collapse.md) examines how this [selection bias](./Sample_Selection_Bias.md) can accelerate [model collapse](./Model_Collapse.md).

## LLM reliability

Research on [LLM reliability](./LLM_Reliability.md) asks whether model responses remain grounded in adequate evidence. The NeurIPS 2026 paper [Illusory Pattern Perception Drives Spurious Inference in Large Language Models](./Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models.md) uses three psychological tasks to compare illusory pattern perception in LLMs and humans.

[EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems](./EviCon.md) (ICLR 2027) extends this question to social influence. A model that readily accepts good advice may also follow a peer into error. Measuring these two kinds of revision separately reveals a trade-off that a single agreement rate conceals.

## Data centric ML and trustworthy AI

[Data Centric ML](./Data_Centric_Machine_Learning.md) covers data selection, valuation, filtering, and evaluation. [Trustworthy AI](./Trustworthy_AI.md) connects unlearning, fairness, robustness, privacy, security, interpretability, and reliability.

## Geometry and distributed learning

[Wasserstein Geometry](./Wasserstein_Geometry.md), [Distributed Wasserstein Barycenter](./Distributed_Wasserstein_Barycenter.md), and [Distributed Learning](./Distributed_Learning.md) provide tools for collaborative evaluation, optimal-transport proxies, decentralized data access, and distributional references for networked AI systems.
