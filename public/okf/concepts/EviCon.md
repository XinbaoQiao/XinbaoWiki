---
type: publication
title: >-
  EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in
  LLM-Based Multi-Agent Systems
description: >-
  Tests when a language model benefits from a peer’s answer and when faulty
  evidence leads it to abandon a correct answer.
tags:
  - en
  - publication
  - paper
  - iclr-2027
  - llm
timestamp: '2026-12-17T00:00:00+08:00'
modified: '2026-12-18T11:46:40.647Z'
content_hash: 'sha256:ecb1ae0f4a98450c314dde3a7b8ef104910fd52f917b8e6c83032eb8d1252738'
reviewed_at: '2026-12-18T11:47:07.263Z'
review_due: '2027-03-18'
language: en
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-18T11:47:07.263Z'
  reviewDue: '2027-03-18'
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
The paper asks what makes a language model change its answer after seeing a peer’s response. Agreement can correct an initial mistake, but it can also turn a correct answer into an error. The study distinguishes these outcomes rather than treating agreement itself as a sign of reliability.

## Overview

Across five language models, the authors compare three kinds of peer input: an answer alone, an answer accompanied by grounded evidence, and an answer accompanied by erroneous evidence. The comparison isolates the role of the evidence behind a peer’s answer. The paper also introduces ARBITER as part of its study of evidence-sensitive collaboration.

## Key takeaways

- **Agreement and correctness are different outcomes.** A model can agree with a peer by correcting an error or by abandoning a correct answer.
- **Evidence quality matters more than the presence of an explanation alone.** The study distinguishes answers with grounded evidence from those accompanied by erroneous evidence.
- **Evaluate revisions, not just final consensus.** Separating helpful corrections from harmful reversals makes the reliability cost of conformity visible.

## Publication

Xin Liu, Hao Zheng, Peihua Mai, **[Xinbao Qiao](./Xinbao_Qiao.md)**, Tianqi Shan, Fei Ma, Li Liu, Wenqi Ren. Accepted at the International Conference on Learning Representations (ICLR), 2027. [OpenReview](https://openreview.net/forum?id=hPMK4TNqK6).

Related topic: [LLM reliability](./LLM_Reliability.md). See the [publication list](./Publications.md) for other papers.
