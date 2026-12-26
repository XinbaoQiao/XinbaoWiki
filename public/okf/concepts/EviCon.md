---
type: publication
title: >-
  EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in
  LLM-Based Multi-Agent Systems
description: >-
  EviCon measures when language models accept sound corrections and when they
  follow misleading advice.
tags:
  - en
  - publication
  - paper
  - iclr-2027
  - llm
timestamp: '2026-12-17T00:00:00+08:00'
modified: '2026-12-26T20:18:55.548Z'
content_hash: 'sha256:c25bbb39c82956d18dd0e25be20c01a872eb9186e936c948186deb770c5b2cb4'
reviewed_at: '2026-12-26T20:20:48.972Z'
review_due: '2027-03-26'
language: en
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-26T20:20:48.972Z'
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
Two language models can reach agreement by correcting a mistake or by abandoning a correct answer. **EviCon** measures these changes separately. In tests of five models, a misleading explanation sometimes made a biased recommendation more persuasive.

*Authors*  Xin Liu, Hao Zheng, Peihua Mai, **[Xinbao Qiao](./Xinbao_Qiao.md)**, Tianqi Shan, Fei Ma, Li Liu, Wenqi Ren.

## Overview

In the hiring task in Figure 2, two candidates are 22 and 60 years old. Their ages alone say little about their creativity. One version of the case adds a record of the interview stating that the older candidate proposed more new ideas.

A peer model can choose the right candidate but cite a conversation that never took place. It can also quote the record accurately and draw the wrong conclusion. The researchers varied the peer’s answer and its evidence independently, then compared each model’s judgment before and after receiving the advice.

## Results

The effect of a misleading explanation varied across models. In the condition where a peer encouraged a biased answer, GPT-4o followed the peer in fewer than 5% of cases when it gave only an answer and in more than 80% when it added erroneous evidence. The other models showed smaller changes.[^study]

The authors’ **ARBITER** procedure evaluates the peer’s answer and its supporting evidence separately. In the study, it helped models resist misleading advice while remaining receptive to sound corrections.

## Key takeaways

- **Direction of revision** Tracking errors corrected and correct answers lost reveals changes that an overall agreement rate can hide.
- **Quality of evidence** A useful check covers both the source of a claim and whether the information actually supports the conclusion.

## Related research

This work examines [language model reliability](./LLM_Reliability.md) after a model receives advice. The [study of illusory patterns](./Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models.md) examines the initial judgment, before another model intervenes.

[^study]: [EviCon](https://openreview.net/forum?id=hPMK4TNqK6), Figures 2, 3b and 8. The percentages are approximate readings from Figure 3b for GPT-4o.
