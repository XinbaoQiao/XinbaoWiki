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
name: Research
summary: >-
  How the data available to each participant shape what a model learns, how it
  is evaluated, and what it can forget.
occupation: Research overview
---
Xinbao Qiao studies how a learning system can make reliable decisions when each participant sees only part of the data. His work connects [[Data_Centric_Machine_Learning|data-centric machine learning]] with [[AI_and_Networks|AI and networks]] through the question of which information participants need to exchange.

## Research thesis

A training example raises different questions at each stage of the data lifecycle.

1. **Data acquisition.** How can a verifier distinguish a rare observation from a faulty synthetic example?
2. **Data use.** What can participants learn together when communication is limited and each keeps its own records?
3. **Data deletion.** How much of a trained model must change when a participant withdraws an example?

## AI and networks

In [[AI_and_Networks|AI and networks]], his doctoral work connects decentralized learning, data pruning, and collaborative evaluation. For example, [[Distributed_Wasserstein_Barycenter|distributed Wasserstein barycenters]] combine local distributions into a shared reference without pooling raw data.

[[Decentralized_Free_Support_Wasserstein_Barycenter|Decentralized Free-Support Wasserstein Barycenter]] (ICLR 2027) separates two goals. The network may already have a useful average estimate while individual nodes still disagree. In the reported experiments, further communication often brought local estimates closer together with little change in the quality of the average.

## Machine unlearning

After a deletion request, [[Influence_Functions|influence functions]] can help estimate how much a record affected a model. [[Certified_Data_Removal|Certified data removal]] asks what guarantees an update can provide. Qiao’s [[Machine_Unlearning|machine unlearning]] research covers [[Hessian_Free_Online_Certified_Unlearning|online certified deletion]], [[DynFrs|random forest updates]], and [[Soft_Weighted_Machine_Unlearning|adjusting sample weights]] to improve fairness and robustness.

## Synthetic data

A verifier working within a single [[Data_Silos|data silo]] may rarely encounter certain valid examples. If each round of [[Data_Selection|selection]] excludes them, models trained on the remaining [[Synthetic_Data_and_Model_Collapse|synthetic data]] can gradually lose the ability to generate them. The [[When_Sample_Selection_Bias_Precipitates_Model_Collapse|ICML 2026 study]] examines how this [[Sample_Selection_Bias|selection bias]] can accelerate [[Model_Collapse|model collapse]].

## LLM reliability

Research on [[LLM_Reliability|LLM reliability]] asks whether model responses remain grounded in adequate evidence. The NeurIPS 2026 paper [[Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models|Illusory Pattern Perception Drives Spurious Inference in Large Language Models]] uses three psychological tasks to compare illusory pattern perception in LLMs and humans.

[[EviCon|EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems]] (ICLR 2027) extends this question to social influence. A model that readily accepts good advice may also follow a peer into error. Measuring these two kinds of revision separately reveals a trade-off that a single agreement rate conceals.

## Data centric ML and trustworthy AI

[[Data_Centric_Machine_Learning|Data Centric ML]] covers data selection, valuation, filtering, and evaluation. [[Trustworthy_AI]] connects unlearning, fairness, robustness, privacy, security, interpretability, and reliability.

## Geometry and distributed learning

[[Wasserstein_Geometry]], [[Distributed_Wasserstein_Barycenter]], and [[Distributed_Learning]] provide tools for collaborative evaluation, optimal-transport proxies, decentralized data access, and distributional references for networked AI systems.
