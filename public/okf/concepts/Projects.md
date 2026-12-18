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
language: en
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-18T13:25:32.241Z'
  reviewDue: '2027-03-18'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Projects'
  chunking: markdown-heading-v1
source_ids:
  - src-9c87e838427e2bfd
source_path: wiki/Projects.md
---
## Research projects

### AI and networks

[AI and networks](./AI_and_Networks.md) covers both AI for networked systems and networks for AI. Projects include data pruning for decentralized learning, communication-aware evaluation, reliability across data silos, and distributed computation of Wasserstein reference distributions.

### Distributed Wasserstein barycenters

[Distributed Wasserstein barycenters](./Distributed_Wasserstein_Barycenter.md) give multiple parties a way to compute or approximate a shared reference distribution from local empirical measures. That reference can support collaborative evaluation, sample scoring, and synthetic-data verification.

In [Decentralized Free-Support Wasserstein Barycenter](./Decentralized_Free_Support_Wasserstein_Barycenter.md) (ICLR 2027), each node moves a set of representative points toward its local data and averages the updates with its neighbors. The experiments compare these movable points with fixed grids on synthetic distributions, images, and 3D point clouds. [GitHub](https://github.com/XinbaoQiao/Decentralized-Free-Support-Wasserstein-Barycenter).

### Machine unlearning

[Machine Unlearning](./Machine_Unlearning.md) includes both approximate certified unlearning for differentiable models and exact or efficient unlearning for tree ensembles. Related work includes [Hessian-Free Online Certified Unlearning](./Hessian_Free_Online_Certified_Unlearning.md), [Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness](./Soft_Weighted_Machine_Unlearning.md), and [DynFrs: An Efficient Framework for Machine Unlearning in Random Forest](./DynFrs.md).

### Collaborative evaluation

A local verifier may reject a valid sample because similar examples are missing from its records. In the ICML 2026 study, [collaborative evaluation](./Collaborative_Evaluation.md) uses a reference distribution built from several parties to assess such samples while keeping raw observations local.

### Synthetic data

[Synthetic Data](./Synthetic_Data_and_Model_Collapse.md) asks when generated data can safely replace or augment real data, and when recursive training amplifies bias or erodes diversity. The current emphasis is low-resource communities, where fragmented real-data coverage makes local filtering more likely to prune valid tail modes. A central paper is [When Sample Selection Bias Precipitates Model Collapse](./When_Sample_Selection_Bias_Precipitates_Model_Collapse.md).

### Trustworthy LLM systems

[LLM Reliability](./LLM_Reliability.md) examines whether language models infer relations without adequate evidence. The NeurIPS 2026 paper [Illusory Pattern Perception Drives Spurious Inference in Large Language Models](./Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models.md) compares LLM and human illusory pattern perception across three psychological tasks.

[EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems](./EviCon.md) (ICLR 2027) tests five models with three versions of a peer message. The peer gives an answer alone, supports it with accurate evidence, or supplies faulty evidence. The authors then examine how often each model revises its initial judgment.
