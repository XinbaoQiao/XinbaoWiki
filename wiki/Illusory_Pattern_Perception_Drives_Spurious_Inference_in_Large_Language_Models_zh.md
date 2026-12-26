---
type: publication
title: Illusory Pattern Perception Drives Spurious Inference in Large Language Models
description: NeurIPS 2026 论文，通过三个心理任务比较大语言模型与人类的错觉模式感知，并用稀疏自编码器分析相关特征。
tags:
  - zh
  - publication
  - paper
  - accepted
  - neurips-2026
  - llm-reliability
timestamp: '2026-09-25T13:49:35+09:00'
modified: '2026-12-26T12:02:04.253Z'
content_hash: 'sha256:032107109e47bbfd4ef93f8984b60f4803871dc1a6deed65a4fcb6c6a94e121b'
reviewed_at: '2026-12-26T12:02:47.133Z'
review_due: '2027-12-26'
name: Illusory Pattern Perception Drives Spurious Inference in Large Language Models
language: zh
summary: NeurIPS 2026 论文，通过三个心理任务比较大语言模型与人类的错觉模式感知，并用稀疏自编码器分析相关特征。
dates: 2026年12月6日至12日
authors:
  - Peihua Mai
  - Zhuoyan Shao
  - 乔鑫宝
  - 张萌
  - Xinyue Zhou
  - Yan Pang
venue: NeurIPS 2026
location: 澳大利亚悉尼（主会场）
year: 2026
status: accepted
publication_type: 会议论文
links:
  - label: NeurIPS 2026 会议官网
    url: 'https://neurips.cc/Conferences/2026'
  - label: OpenReview
    url: 'https://openreview.net/forum?id=VLcmdFfRQc'
  - label: arXiv
    url: 'https://arxiv.org/abs/2610.07791'
  - label: PDF
    url: 'https://arxiv.org/pdf/2610.07791'
  - label: Code
    url: 'https://github.com/NusIoraPrivacy/illusory'
paper_highlight:
  tldr: >-
    大语言模型可能在随机或不足的证据中推断关联，甚至构造因果叙事。论文通过三个心理任务比较模型与人类，并结合稀疏自编码器分析相关内部特征，揭示这类错觉如何影响推理可靠性。
  image: /papers/illusory-pattern/overview.webp
  image_alt: 三个心理任务、模型与人类比较，以及稀疏自编码器特征分析的研究框架。
  width: 1800
  height: 839
  figures:
    - image: /papers/illusory-pattern/human-comparison.webp
      image_alt: 三个任务中人类与大语言模型的回答（表 1）。
      width: 1740
      height: 778
    - image: /papers/illusory-pattern/figure-2.webp
      image_alt: 思维链提示下的人类与大语言模型回答（图 2）。
      width: 1657
      height: 479
    - image: /papers/illusory-pattern/figure-3.webp
      image_alt: 按 SAE 特征类别汇总的激活变化（图 3）。
      width: 1723
      height: 617
research_parent: LLM_Reliability_zh
translation_of: Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models
---
大语言模型何时会从随机或互不相关的观察中看出规律？这项研究考察模型如何在证据不足时仍然推断出关联。[^paper]

该论文由麦佩华\*、邵卓妍\*、**[[Xinbao_Qiao|乔鑫宝]]**\*、张萌、周欣悅、庞严合著，获 NeurIPS 2026 录用。

\* 共同第一作者。

## 概述

研究改编经典心理实验，设置社群关联（community correlation）、投资关联（investment correlation）和阴谋信念（conspiracy belief）三个任务，并直接比较大语言模型与人类参与者的行为。

在两个关联任务中，正负信息的比例相同，但不同群体或公司的信息数量不同；阴谋信念任务考察对模糊事件之间因果联系的判断。受测模型经常表现出更强的错觉模式感知，但结果随模型与任务而变化。

论文使用稀疏自编码器（SAE）分析成对提示下的内部特征变化，发现整体频率感知与分析性认知取向相关特征与错觉推理有关。[^paper]

## 关键启示

- **信息数量不等于关联证据。** 更常出现的群体或公司可能获得缺乏证据支持的正面关联。
- **推理可靠性也取决于关系判断。** 准确的单条信息仍可能被组合成缺乏支持的因果解释。
- **特征分析提供机制线索。** SAE 结果揭示与错觉推理相关的内部信号，结论应限于受测模型与任务。

[^paper]: [arXiv:2610.07791](https://arxiv.org/abs/2610.07791).

## 定位

这篇论文属于 [[LLM_Reliability|大语言模型可靠性]] 与 [[Trustworthy_AI|可信 AI]] 方向，也延续了乔鑫宝对有限或误导性证据如何影响 AI 系统的研究关注。
