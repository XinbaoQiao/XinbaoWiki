---
type: Project overview
title: Projects
description: >-
  From computing a shared distribution across a network to testing how language
  models respond to peer advice.
tags:
  - en
  - project
  - overview
  - project-overview
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-18T13:23:24.116Z'
content_hash: 'sha256:328855727b38619eadeac00f931e949a552da7dc6ab006762987fd51f129523d'
reviewed_at: '2026-12-18T13:25:32.241Z'
review_due: '2027-03-18'
name: Projects
summary: >-
  From computing a shared distribution across a network to testing how language
  models respond to peer advice.
occupation: Project overview
---
## Research projects

### AI and networks

[[AI_and_Networks|AI and networks]] covers both AI for networked systems and networks for AI. Projects include data pruning for decentralized learning, communication-aware evaluation, reliability across data silos, and distributed computation of Wasserstein reference distributions.

### Distributed Wasserstein barycenters

[[Distributed_Wasserstein_Barycenter|Distributed Wasserstein barycenters]] give multiple parties a way to compute or approximate a shared reference distribution from local empirical measures. That reference can support collaborative evaluation, sample scoring, and synthetic-data verification.

In [[Decentralized_Free_Support_Wasserstein_Barycenter|Decentralized Free-Support Wasserstein Barycenter]] (ICLR 2027), each node moves a set of representative points toward its local data and averages the updates with its neighbors. The experiments compare these movable points with fixed grids on synthetic distributions, images, and 3D point clouds. [GitHub](https://github.com/XinbaoQiao/Decentralized-Free-Support-Wasserstein-Barycenter).

### Machine unlearning

[[Machine_Unlearning]] includes both approximate certified unlearning for differentiable models and exact or efficient unlearning for tree ensembles. Related work includes [[Hessian_Free_Online_Certified_Unlearning|Hessian-Free Online Certified Unlearning]], [[Soft_Weighted_Machine_Unlearning|Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness]], and [[DynFrs|DynFrs: An Efficient Framework for Machine Unlearning in Random Forest]].

### Collaborative evaluation

A local verifier may reject a valid sample because similar examples are missing from its records. In the ICML 2026 study, [[Collaborative_Evaluation|collaborative evaluation]] uses a reference distribution built from several parties to assess such samples while keeping raw observations local.

### Synthetic data

[[Synthetic_Data_and_Model_Collapse|Synthetic Data]] asks when generated data can safely replace or augment real data, and when recursive training amplifies bias or erodes diversity. The current emphasis is low-resource communities, where fragmented real-data coverage makes local filtering more likely to prune valid tail modes. A central paper is [[When_Sample_Selection_Bias_Precipitates_Model_Collapse]].

### Trustworthy LLM systems

[[LLM_Reliability]] examines whether language models infer relations without adequate evidence. The NeurIPS 2026 paper [[Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models|Illusory Pattern Perception Drives Spurious Inference in Large Language Models]] compares LLM and human illusory pattern perception across three psychological tasks.

[[EviCon|EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems]] (ICLR 2027) tests five models with three versions of a peer message. The peer gives an answer alone, supports it with accurate evidence, or supplies faulty evidence. The authors then examine how often each model revises its initial judgment.
