---
type: publication
title: >-
  EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in
  LLM-Based Multi-Agent Systems
description: ICLR 2027 论文，研究同伴提供的证据如何影响语言模型纠正错误或放弃正确答案的概率。
tags:
  - zh
  - publication
  - paper
  - iclr-2027
  - llm
timestamp: '2026-12-17T00:00:00+08:00'
modified: '2026-12-18T13:23:24.043Z'
content_hash: 'sha256:18ed0d20db1fab4411b1c9684b968e0f0ab61c52390d312dbaa7ca774839db0b'
reviewed_at: '2026-12-18T13:25:32.242Z'
review_due: '2027-03-18'
language: zh
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-18T13:25:32.242Z'
  reviewDue: '2027-03-18'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:EviCon_zh'
  chunking: markdown-heading-v1
source_ids:
  - src-9add4ecb1d909f27
  - src-ea6243f5808c707b
source_path: wiki/EviCon_zh.md
---
**EviCon** 研究同伴给出的证据如何影响语言模型改答。模型纠正自己的错误时，与同伴的一致率会上升。模型放弃正确答案、跟随同伴犯错时，一致率也会上升。研究分别衡量这两种变化。

## 研究概述

作者在五个语言模型上比较三种情形。同伴只给出答案、给出答案并附上可靠证据，或给出答案并附上错误证据。实验还改变了语境的歧义程度，以及同伴意见是强化还是质疑带有偏见的判断。

## 研究结果

在所测模型中，可靠证据通常有助于纠错，错误证据则可能让模型更容易接受同伴带有偏见的答案。作者提出的 ARBITER 将同伴的答案和支持该答案的证据分开评估。论文报告，在这组实验中，该策略帮助模型抵抗错误建议，同时保留了同伴帮助纠错的能力。[OpenReview](https://openreview.net/forum?id=hPMK4TNqK6)。

## 关键启示

- **达成一致不等于作出正确判断。** 模型可能因同伴纠正原有错误，也可能因此放弃原本正确的答案。
- **有解释不等于有可靠证据。** 研究将有依据的证据与错误证据分开比较，不把两者都归为“提供解释”。
- **评估应追踪答案如何改变。** 分别统计有益纠错和有害改答，才能看出从众对可靠性的不同影响。

## 发表信息

Xin Liu、Hao Zheng、麦佩华、**[乔鑫宝](./Qiao_Xinbao_zh.md)**、Tianqi Shan、Fei Ma、Li Liu、Wenqi Ren。论文获国际学习表征会议（ICLR 2027）录用。

相关方向：[大语言模型可靠性](./LLM_Reliability_zh.md)。更多论文见[论文列表](./Publications_zh.md)。
