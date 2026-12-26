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
modified: '2026-12-26T08:05:23.019Z'
content_hash: 'sha256:1569c02046ff96098c3f33f3e7e4fffc4cc49ea07bbecbc699260613b9d1ff53'
reviewed_at: '2026-12-26T08:05:46.355Z'
review_due: '2027-03-26'
name: Research
summary: >-
  How the data available to each participant shape what a model learns, how it
  is evaluated, and what it can forget.
occupation: Research overview
show_summary: false
---
What should participants share when each sees only part of the data? Xinbao Qiao studies this question in [[Data_Centric_Machine_Learning|data-centric machine learning]] and [[AI_and_Networks|AI and networks]].

## Research thesis

A training example raises three questions over its lifetime.

1. **[[Synthetic_Data_and_Model_Collapse|Data acquisition]]** How can a verifier distinguish a rare observation from an error in synthetic data?
2. **[[AI_and_Networks|Data use]]** What can participants learn together if they keep their records local and exchange only a few messages?
3. **[[Machine_Unlearning|Data deletion]]** Which parts of a trained model need to change when a participant withdraws an example?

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

## Data-centric ML and trustworthy AI

[[Data_Centric_Machine_Learning|Data-centric machine learning]] covers data selection, valuation, filtering, and evaluation. [[Trustworthy_AI]] connects unlearning, fairness, robustness, privacy, security, interpretability, and reliability.

## Geometry and distributed learning

[[Wasserstein_Geometry]], [[Distributed_Wasserstein_Barycenter]], and [[Distributed_Learning]] provide tools for collaborative evaluation, optimal-transport proxies, decentralized data access, and distributional references for networked AI systems.
