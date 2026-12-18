---
type: publication
title: >-
  EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in
  LLM-Based Multi-Agent Systems
description: 比较不同质量的同伴证据，分析语言模型何时能借助同伴纠错、何时反而放弃正确答案。
tags:
  - zh
  - publication
  - paper
  - iclr-2027
  - llm
timestamp: '2026-12-17T00:00:00+08:00'
modified: '2026-12-18T04:58:22.242Z'
content_hash: 'sha256:26a627cc667cbe34136cef939110c800dd0a2adf0a2e96c9988bf3cbd9331087'
reviewed_at: '2026-12-18T04:58:22.896Z'
review_due: '2027-03-18'
language: zh
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-18T04:58:22.896Z'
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
语言模型看到同伴的回答后，改变原来的判断是好事吗？同伴有时能纠正错误，也可能让模型放弃原本正确的答案。这项研究将两种情形分开考察，而不是把回答趋同本身视为可靠性的标志。

## 研究概述

作者在五个语言模型上比较三种同伴输入：仅给出答案、同时给出有依据的证据，以及同时给出错误证据。对照实验关注的是支撑同伴答案的证据如何影响模型判断。论文还提出了 ARBITER，用于研究如何在协作中根据证据调整判断。

## 关键启示

- **达成一致不等于作出正确判断。** 模型可能因同伴纠正原有错误，也可能因此放弃原本正确的答案。
- **有解释不等于有可靠证据。** 研究将有依据的证据与错误证据分开比较，不把两者都归为“提供解释”。
- **评估应追踪答案如何改变。** 分别统计有益纠错和有害改答，才能看出从众对可靠性的不同影响。

## 发表信息

Xin Liu, Hao Zheng, Peihua Mai, **[Xinbao Qiao](./Qiao_Xinbao_zh.md)**, Tianqi Shan, Fei Ma, Li Liu, Wenqi Ren. 已获国际学习表征会议（ICLR 2027）录用。 [OpenReview](https://openreview.net/forum?id=hPMK4TNqK6).

相关方向：[大语言模型可靠性](./LLM_Reliability_zh.md)。更多论文见[论文列表](./Publications_zh.md)。
