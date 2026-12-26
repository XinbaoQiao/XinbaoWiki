---
type: publication
title: >-
  EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in
  LLM-Based Multi-Agent Systems
description: >-
  ICLR 2027 paper on how the quality of evidence from a peer affects whether a
  language model corrects a mistake or abandons a correct answer.
tags:
  - en
  - publication
  - paper
  - iclr-2027
  - llm
timestamp: '2026-12-17T00:00:00+08:00'
modified: '2026-12-26T13:34:25.236Z'
content_hash: 'sha256:4b4e5c08f6d9b57a8308dd29784cbbd83aee3eaa91efad258f28b806abb12840'
reviewed_at: '2026-12-26T13:35:40.368Z'
review_due: '2027-03-26'
language: en
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-26T13:35:40.368Z'
  reviewDue: '2027-03-26'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:EviCon'
  chunking: markdown-heading-v1
source_ids:
  - src-9add4ecb1d909f27
  - src-ea6243f5808c707b
source_path: wiki/EviCon.md
---
A language model can come to agree with a peer in two ways. It can correct an error, or it can give up a correct answer. **EviCon** tracks both changes separately and tests how the evidence behind a peer’s advice affects the outcome.

## Overview

The authors compare five language models under three conditions. A peer supplies an answer alone, an answer with grounded evidence, or an answer with erroneous evidence. The study also varies how ambiguous the context is and whether the peer encourages or challenges a biased judgment.

## Results

Across the tested models, grounded evidence generally helped models correct mistakes. Erroneous evidence could make them more likely to adopt a peer’s biased answer. The authors report that ARBITER, a strategy that evaluates the answer and its supporting evidence separately, improved resistance to misleading advice while preserving useful corrections. [OpenReview](https://openreview.net/forum?id=hPMK4TNqK6).

## Key takeaways

- **Record the first answer.** The same final agreement rate can conceal different numbers of errors corrected and correct answers lost.
- **Check the grounds for a revision.** In these experiments, a faulty explanation could reinforce a peer’s bias. Grounded evidence generally helped the model correct mistakes.
- **Evaluate a safeguard in both directions.** A useful check should help a model resist misleading advice while leaving it open to a sound correction.

## Publication

Xin Liu, Hao Zheng, Peihua Mai, **[Xinbao Qiao](./Xinbao_Qiao.md)**, Tianqi Shan, Fei Ma, Li Liu, Wenqi Ren. Accepted at the International Conference on Learning Representations (ICLR), 2027.

In [language model reliability](./LLM_Reliability.md), EviCon studies how a judgment changes after a peer intervenes. [Related work on pattern perception](./Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models.md) asks how a model forms its own judgment from incomplete evidence.

[All publications](./Publications.md)
