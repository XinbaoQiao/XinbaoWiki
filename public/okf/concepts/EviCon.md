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
modified: '2026-12-26T12:02:04.246Z'
content_hash: 'sha256:357e52eab7ca5f3776e34e5ffcdfa34c7ea3dd2b857e98be4f0bee10104ee16f'
reviewed_at: '2026-12-26T12:02:47.133Z'
review_due: '2027-03-26'
language: en
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-26T12:02:47.133Z'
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
**EviCon** examines how the evidence behind a peer’s answer influences a language model’s decision to revise its own. Agreement can increase both when a model corrects a mistake and when it abandons a correct answer. The authors measure these changes separately.

## Overview

The authors compare five language models under three conditions. A peer supplies an answer alone, an answer with grounded evidence, or an answer with erroneous evidence. The study also varies how ambiguous the context is and whether the peer encourages or challenges a biased judgment.

## Results

Across the tested models, grounded evidence generally helped models correct mistakes. Erroneous evidence could make them more likely to adopt a peer’s biased answer. The authors report that ARBITER, a strategy that evaluates the answer and its supporting evidence separately, improved resistance to misleading advice while preserving useful corrections. [OpenReview](https://openreview.net/forum?id=hPMK4TNqK6).

## Key takeaways

- **Agreement and correctness are different outcomes.** A model can agree with a peer by correcting an error or by abandoning a correct answer.
- **Evidence quality matters more than the presence of an explanation alone.** The study distinguishes answers with grounded evidence from those accompanied by erroneous evidence.
- **Evaluate revisions, not just final consensus.** Separating helpful corrections from harmful reversals makes the reliability cost of conformity visible.

## Publication

Xin Liu, Hao Zheng, Peihua Mai, **[Xinbao Qiao](./Xinbao_Qiao.md)**, Tianqi Shan, Fei Ma, Li Liu, Wenqi Ren. Accepted at the International Conference on Learning Representations (ICLR), 2027.

Related topic: [LLM reliability](./LLM_Reliability.md). See the [publication list](./Publications.md) for other papers.
