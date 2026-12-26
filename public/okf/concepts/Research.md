---
type: Research overview
title: Research
description: >-
  AI and networks, data-centric machine learning, and the evidence behind model
  decisions.
tags:
  - en
  - research
  - overview
  - research-overview
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-26T12:11:21.804Z'
content_hash: 'sha256:7d2e06a12363b900abc5ae61e71a8c2ae0d21edd8a7e1b003fa44f65f1a70899'
reviewed_at: '2026-12-26T12:11:35.372Z'
review_due: '2027-03-26'
language: en
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-26T12:11:35.372Z'
  reviewDue: '2027-03-26'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Research'
  chunking: markdown-heading-v1
source_ids: []
source_path: wiki/Research.md
---
Xinbao Qiao studies how communication limits and the choice of training examples shape what models learn from data spread across devices and institutions.

## Research areas

1. **[AI and networks](./AI_and_Networks.md)** What must devices exchange to [train a model](./Distributed_Learning.md) or [evaluate samples together](./Collaborative_Evaluation.md) when bandwidth is limited?
2. **[Data-centric ML](./Data_Centric_Machine_Learning.md)** How do [generation](./Synthetic_Data_and_Model_Collapse.md), [selection and weighting](./Data_Selection.md) and [deletion](./Machine_Unlearning.md) change what a model learns?

## When local evidence is incomplete

The two areas meet in synthetic data verification. A local filter may reject a valid example simply because it looks unfamiliar. Repeating that decision over many rounds can make rare cases disappear. Qiao and his coauthors studied [how selection bias leads to model collapse](./When_Sample_Selection_Bias_Precipitates_Model_Collapse.md) and how a broader reference can help.

A related problem is how to build that reference. In [decentralized barycenter computation](./Decentralized_Free_Support_Wasserstein_Barycenter.md), neighboring devices exchange the positions of representative points. Each device keeps its original observations.

## Reliability across tasks

[Trustworthy AI](./Trustworthy_AI.md) concerns how to judge the outcome of these decisions. After a deletion, how close is the updated model to one trained without that record? For a language model, what evidence justifies changing an answer? Work on [language model reliability](./LLM_Reliability.md) examines both [patterns inferred from noise](./Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models.md) and [the influence of another model’s advice](./EviCon.md).

[Research projects](./Projects.md) · [Publications by year](./Publications.md)
