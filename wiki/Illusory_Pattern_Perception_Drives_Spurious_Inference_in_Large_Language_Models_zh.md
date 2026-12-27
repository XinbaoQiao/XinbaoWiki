---
type: publication
title: Illusory Pattern Perception Drives Spurious Inference in Large Language Models
description: 三项人机对照实验发现，受测语言模型在多项任务中比人更容易推断出虚假关联。稀疏自编码器分析识别出与频次偏差相关的内部特征。
tags:
  - zh
  - publication
  - paper
  - accepted
  - neurips-2026
  - llm-reliability
timestamp: '2026-09-25T13:49:35+09:00'
modified: '2026-12-27T14:25:16.649Z'
content_hash: 'sha256:20b39c32ff9d0f30b29fc6e2a543a393e5a0abeccebc1661d93c3a1f60d6ae47'
reviewed_at: '2026-12-27T14:25:37.748Z'
review_due: '2027-12-27'
name: Illusory Pattern Perception Drives Spurious Inference in Large Language Models
language: zh
summary: 三项人机对照实验发现，受测语言模型在多项任务中比人更容易推断出虚假关联。稀疏自编码器分析识别出与频次偏差相关的内部特征。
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
    三项人机对照实验发现，受测语言模型在多项任务中更容易推断出缺乏统计依据的关联。例如，正面报道占比相同时，多数模型仍偏向投资报道较多的公司。研究者用稀疏自编码器识别出与频次偏差相关的内部特征。
  image: /papers/illusory-pattern/overview.webp
  image_alt: 三项任务分别涉及社群评价、投资选择和事件间的因果判断。研究者还分析了模型作出不同选择时内部活动的变化。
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
**错觉模式感知**指在缺乏统计依据时仍从观测中推断出关联。本文将三项认知心理学实验用于九个大语言模型，并与人类参与者对照。受测模型在多项任务中表现出更强的错觉模式感知倾向。研究者进一步用稀疏自编码器识别相关特征，并通过干预检验这些特征对模型判断的影响。[^paper]

*作者*　麦佩华\*、邵卓妍\*、**[[Xinbao_Qiao|乔鑫宝]]**\*、张萌、周欣悅、庞严。

\* 共同第一作者。

## 概述

研究者在社群评价和投资选择任务中改变报道总数，保持正面报道的比例相同。例如，甲公司有 24 条报道，其中 16 条正面，乙公司有 12 条报道，其中 8 条正面。两家公司的正面报道都占三分之二。第三项任务考察参与者在信息含糊时推断事件之间存在因果关系的倾向。

## 结果

在投资任务中，报道较少的公司在九个模型的选择中平均占 31%，在人类参与者的选择中占 40%。其中一个模型反而偏好报道较少的公司。在社群评价任务中，模型选择记录较少的社群的比例平均为 15%，人类参与者为 46%。[^paper]

研究者用稀疏自编码器找出与这些选择相关的内部活动模式。在三个开放模型中，调整一组特征后，模型选择记录较少的社群的比例上升了 18 至 29 个百分点。这项干预说明这组特征会影响选择，其他因素也可能参与其中。[^paper]

## 关键启示

- **出现次数与相对比例** 固定正面报道的比例，再改变报道总量，可以单独考察反复提及对判断的影响。
- **模型与任务差异** 平均值可能掩盖个别模型相反的偏好。同一模型在两项任务中表现出的偏好强度也可能不同。

## 相关研究

这项[[LLM_Reliability|语言模型可靠性]]研究在正面报道占比不变时改变报道总量，检验重复接触对初次判断的影响。[[EviCon]] 则从模型已经给出答案的时刻开始，检验同伴的建议能否纠正错误，又会引入哪些新错误。

[^paper]: [论文原文](https://arxiv.org/abs/2610.07791)第 3.1 节、表 1 和表 4。内部特征的干预结果对应社群评价任务。
