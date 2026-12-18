---
type: Project overview
title: Projects
description: >-
  Research projects in AI and networks, machine unlearning, synthetic data, and
  reliable language models.
tags:
  - en
  - project
  - overview
  - project-overview
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-18T03:54:15.089Z'
content_hash: 'sha256:2a7e09b676469591c0888914930f4113845c07803eb3458a5e57b950c856b2a7'
reviewed_at: '2026-12-18T03:54:30.340Z'
review_due: '2027-03-18'
name: Projects
summary: >-
  Research projects in AI and networks, machine unlearning, synthetic data, and
  reliable language models.
occupation: Project overview
---
## Research projects

### AI and networks

[[AI_and_Networks|AI and networks]] covers both AI for networked systems and networks for AI. Projects include data pruning for decentralized learning, communication-aware evaluation, reliability across data silos, and distributed computation of Wasserstein reference distributions.

### Distributed Wasserstein barycenters

[[Distributed_Wasserstein_Barycenter|Distributed Wasserstein barycenters]] give multiple parties a way to compute or approximate a shared reference distribution from local empirical measures. That reference can support collaborative evaluation, sample scoring, and synthetic-data verification.

[[Decentralized_Free_Support_Wasserstein_Barycenter|Decentralized Free-Support Wasserstein Barycenter]], accepted at ICLR 2027, learns movable support points from data held across a network. It distinguishes the communication needed for a good shared barycenter from the communication needed for local copies to agree.

### Machine unlearning

[[Machine_Unlearning]] includes both approximate certified unlearning for differentiable models and exact or efficient unlearning for tree ensembles. Related work includes [[Hessian_Free_Online_Certified_Unlearning|Hessian-Free Online Certified Unlearning]], [[Soft_Weighted_Machine_Unlearning|Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness]], and [[DynFrs|DynFrs: An Efficient Framework for Machine Unlearning in Random Forest]].

### Collaborative evaluation

[[Collaborative_Evaluation]] studies verification without raw-data exchange. It is used in the ICML 2026 model-collapse work to replace a single low-resource, biased verifier with multi-party Wasserstein-geometry proxies.

### Synthetic data

[[Synthetic_Data_and_Model_Collapse|Synthetic Data]] asks when generated data can safely replace or augment real data, and when recursive training amplifies bias or erodes diversity. The current emphasis is low-resource communities, where fragmented real-data coverage makes local filtering more likely to prune valid tail modes. A central paper is [[When_Sample_Selection_Bias_Precipitates_Model_Collapse]].

### Trustworthy LLM systems

[[LLM_Reliability]] examines whether language models infer relations without adequate evidence. The NeurIPS 2026 paper [[Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models|Illusory Pattern Perception Drives Spurious Inference in Large Language Models]] compares LLM and human illusory pattern perception across three psychological tasks.

[[EviCon|EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems]], accepted at ICLR 2027, examines when peer evidence helps or misleads language models in multi-agent discussions.
