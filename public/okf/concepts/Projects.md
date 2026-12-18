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
  document_id: 'wiki:Projects'
  chunking: markdown-heading-v1
source_ids: []
source_path: wiki/Projects.md
---
## Research projects

### AI and networks

[AI and networks](./AI_and_Networks.md) covers both AI for networked systems and networks for AI. Projects include data pruning for decentralized learning, communication-aware evaluation, reliability across data silos, and distributed computation of Wasserstein reference distributions.

### Distributed Wasserstein barycenters

[Distributed Wasserstein barycenters](./Distributed_Wasserstein_Barycenter.md) give multiple parties a way to compute or approximate a shared reference distribution from local empirical measures. That reference can support collaborative evaluation, sample scoring, and synthetic-data verification.

[Decentralized Free-Support Wasserstein Barycenter](./Decentralized_Free_Support_Wasserstein_Barycenter.md), accepted at ICLR 2027, learns movable support points from data held across a network. It distinguishes the communication needed for a good shared barycenter from the communication needed for local copies to agree.

### Machine unlearning

[Machine Unlearning](./Machine_Unlearning.md) includes both approximate certified unlearning for differentiable models and exact or efficient unlearning for tree ensembles. Related work includes [Hessian-Free Online Certified Unlearning](./Hessian_Free_Online_Certified_Unlearning.md), [Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness](./Soft_Weighted_Machine_Unlearning.md), and [DynFrs: An Efficient Framework for Machine Unlearning in Random Forest](./DynFrs.md).

### Collaborative evaluation

[Collaborative Evaluation](./Collaborative_Evaluation.md) studies verification without raw-data exchange. It is used in the ICML 2026 model-collapse work to replace a single low-resource, biased verifier with multi-party Wasserstein-geometry proxies.

### Synthetic data

[Synthetic Data](./Synthetic_Data_and_Model_Collapse.md) asks when generated data can safely replace or augment real data, and when recursive training amplifies bias or erodes diversity. The current emphasis is low-resource communities, where fragmented real-data coverage makes local filtering more likely to prune valid tail modes. A central paper is [When Sample Selection Bias Precipitates Model Collapse](./When_Sample_Selection_Bias_Precipitates_Model_Collapse.md).

### Trustworthy LLM systems

[LLM Reliability](./LLM_Reliability.md) examines whether language models infer relations without adequate evidence. The NeurIPS 2026 paper [Illusory Pattern Perception Drives Spurious Inference in Large Language Models](./Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models.md) compares LLM and human illusory pattern perception across three psychological tasks.

[EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems](./EviCon.md), accepted at ICLR 2027, examines when peer evidence helps or misleads language models in multi-agent discussions.
