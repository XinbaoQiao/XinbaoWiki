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
modified: '2026-12-26T13:34:25.234Z'
content_hash: 'sha256:bf38789e1496beb8e4aa5707672e5aa1b457a87e062fdfca38f92d71e049dde3'
reviewed_at: '2026-12-26T13:35:40.368Z'
review_due: '2027-03-26'
language: zh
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
  document_id: 'wiki:EviCon_zh'
  chunking: markdown-heading-v1
source_ids:
  - src-9add4ecb1d909f27
  - src-ea6243f5808c707b
source_path: wiki/EviCon_zh.md
---
语言模型听取同伴意见后，可能把错题改对，也可能把对题改错。两种变化都会让它和同伴的答案更加一致。**EviCon** 分别追踪这两种变化，考察同伴给出的证据如何影响结果。

## 研究概述

作者在五个语言模型上比较三种情形。同伴只给出答案、给出答案并附上可靠证据，或给出答案并附上错误证据。实验还改变了语境的歧义程度，以及同伴意见是强化还是质疑带有偏见的判断。

## 研究结果

在所测模型中，可靠证据通常有助于纠错，错误证据则可能让模型更容易接受同伴带有偏见的答案。作者提出的 ARBITER 将同伴的答案和支持该答案的证据分开评估。论文报告，在这组实验中，该策略帮助模型抵抗错误建议，同时保留了同伴帮助纠错的能力。[OpenReview](https://openreview.net/forum?id=hPMK4TNqK6)。

## 关键启示

- **保留模型的初始答案。** 即使最终一致率相同，模型纠正的错误数和放弃的正确答案数也可能相差很大。
- **核查改答的依据。** 在这些实验中，错误解释可能强化同伴的偏见，有依据的解释通常有助于模型纠正错误。
- **从两个方向检验防护措施。** 好的判断机制既能帮助模型抵抗误导，又能让它在证据充分时接受纠正。

## 发表信息

Xin Liu、Hao Zheng、麦佩华、**[乔鑫宝](./Qiao_Xinbao_zh.md)**、Tianqi Shan、Fei Ma、Li Liu、Wenqi Ren。论文获国际学习表征会议（ICLR 2027）录用。

在[大语言模型可靠性](./LLM_Reliability_zh.md)研究中，EviCon 考察同伴介入后模型如何改变判断。[关于错觉模式感知的研究](./Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models_zh.md)则考察证据有限时模型怎样形成自己的判断。

[全部论文](./Publications_zh.md)
