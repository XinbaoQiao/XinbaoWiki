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
modified: '2026-12-18T11:46:40.647Z'
content_hash: 'sha256:7e66295787825ef75d850bad1252e080a4b62a2aa9f66514b34ec51322070cf0'
reviewed_at: '2026-12-18T11:47:07.263Z'
review_due: '2027-03-18'
name: >-
  EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in
  LLM-Based Multi-Agent Systems
language: zh
summary: 比较不同质量的同伴证据，分析语言模型何时能借助同伴纠错、何时反而放弃正确答案。
dates: 2027年4月26日至30日
authors:
  - Xin Liu
  - Hao Zheng
  - Peihua Mai
  - Xinbao Qiao
  - Tianqi Shan
  - Fei Ma
  - Li Liu
  - Wenqi Ren
venue: ICLR 2027
location: Moscone Center（美国加利福尼亚州旧金山）
year: 2027
status: ICLR 2027 已录用
publication_type: 会议论文
links:
  - label: ICLR 2027
    url: 'https://iclr.cc/Conferences/2027'
  - label: OpenReview
    url: 'https://openreview.net/forum?id=hPMK4TNqK6'
paper_highlight:
  tldr: >-
    EviCon 区分语言模型听取同伴意见后纠正错误和放弃正确答案的两种变化。实验在五个模型上改变证据质量、压力方向和语境歧义；ARBITER
    分别评估同伴的答案与支撑证据，以保留有效纠错、减少误导。
  image: /papers/evicon-iclr-2027/framework.webp
  image_alt: 图 2：EviCon 框架结合案例语境、受控生成的同伴消息，以及推动或纠正偏差的两种压力方向。
  width: 1200
  height: 678
  figures:
    - image: /papers/evicon-iclr-2027/conformity-by-direction.webp
      image_alt: 图 3：五个语言模型在推动或纠正偏差的压力下的从众程度。
      width: 1100
      height: 381
    - image: /papers/evicon-iclr-2027/ambiguity-and-offtrack.webp
      image_alt: 图 4：不同语境歧义和同伴消息条件下的从众程度与偏离回答。
      width: 1100
      height: 460
    - image: /papers/evicon-iclr-2027/arbiter-comparison.webp
      image_alt: 图 8：比较 ARBITER 与四种基线在同伴纠错、抵抗误导及综合得分上的表现。
      width: 1100
      height: 231
translation_of: EviCon
---
语言模型看到同伴的回答后，改变原来的判断是好事吗？同伴有时能纠正错误，也可能让模型放弃原本正确的答案。这项研究将两种情形分开考察，而不是把回答趋同本身视为可靠性的标志。

## 研究概述

作者在五个语言模型上比较三种同伴输入：仅给出答案、同时给出有依据的证据，以及同时给出错误证据。对照实验关注的是支撑同伴答案的证据如何影响模型判断。论文还提出了 ARBITER，用于研究如何在协作中根据证据调整判断。

## 关键启示

- **达成一致不等于作出正确判断。** 模型可能因同伴纠正原有错误，也可能因此放弃原本正确的答案。
- **有解释不等于有可靠证据。** 研究将有依据的证据与错误证据分开比较，不把两者都归为“提供解释”。
- **评估应追踪答案如何改变。** 分别统计有益纠错和有害改答，才能看出从众对可靠性的不同影响。

## 发表信息

Xin Liu, Hao Zheng, Peihua Mai, **[[Xinbao_Qiao|Xinbao Qiao]]**, Tianqi Shan, Fei Ma, Li Liu, Wenqi Ren. 已获国际学习表征会议（ICLR 2027）录用。 [OpenReview](https://openreview.net/forum?id=hPMK4TNqK6).

相关方向：[[LLM_Reliability|大语言模型可靠性]]。更多论文见[[Publications|论文列表]]。
