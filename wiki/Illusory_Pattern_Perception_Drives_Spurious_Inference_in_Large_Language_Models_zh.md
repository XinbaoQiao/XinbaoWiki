---
type: publication
title: Illusory Pattern Perception Drives Spurious Inference in Large Language Models
description: 两家公司的正面报道占比相同时，多数受测语言模型更愿意投资报道较多的公司。
tags:
  - zh
  - publication
  - paper
  - accepted
  - neurips-2026
  - llm-reliability
timestamp: '2026-09-25T13:49:35+09:00'
modified: '2026-12-27T06:42:57.130Z'
content_hash: 'sha256:aaf64984afcaa762ea09aad9a3f96997d98ac47e19ccfec43bb0aff4b80bf5b3'
reviewed_at: '2026-12-27T06:43:39.322Z'
review_due: '2027-12-27'
name: Illusory Pattern Perception Drives Spurious Inference in Large Language Models
language: zh
summary: 两家公司的正面报道占比相同时，多数受测语言模型更愿意投资报道较多的公司。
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
    两家公司的正面报道占比相同，其中一家的报道总数是另一家的两倍。在九个语言模型的投资选择中，报道较少的公司平均只获得 31%
    的选择，在人类参与者中这一比例为 40%。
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
甲公司的 24 条报道中有 16 条是正面的，乙公司的 12 条报道中有 8 条是正面的。两家公司的正面报道都占三分之二，多数受测语言模型却更愿意投资报道较多的甲公司。[^paper]

*作者*　麦佩华\*、邵卓妍\*、**[[Xinbao_Qiao|乔鑫宝]]**\*、张萌、周欣悅、庞严。

\* 共同第一作者。

## 概述

研究者改编了三项心理学实验，比较人类参与者和九个语言模型的判断。在社群评价和投资选择任务中，研究者改变各个社群或公司的报道数量，保持正面报道的比例相同。第三项任务考察参与者在信息含糊时，多大程度上会认定事件之间存在因果联系。

## 结果

在投资任务中，报道较少的公司在九个模型的选择中平均占 31%，在人类参与者的选择中占 40%。其中一个模型反而偏好报道较少的公司。在社群评价任务中，模型选择记录较少的社群的比例平均为 15%，人类参与者为 46%。[^paper]

研究者用稀疏自编码器找出与这些选择相关的内部活动模式。在三个开放模型中，调整一组特征后，模型选择记录较少的社群的比例上升了 18 至 29 个百分点。这项干预说明这组特征会影响选择，其他因素也可能参与其中。[^paper]

## 关键启示

- **出现次数与相对比例** 固定正面报道的比例，再改变报道总量，可以单独考察反复提及对判断的影响。
- **模型与任务差异** 平均值可能掩盖个别模型相反的偏好。同一模型在两项任务中表现出的偏好强度也可能不同。

## 相关研究

这项[[LLM_Reliability|语言模型可靠性]]研究关注初次判断所依据的信息。[[EviCon]] 进一步考察模型听取同伴建议后会怎样修改答案。

[^paper]: [论文原文](https://arxiv.org/abs/2610.07791)第 3.1 节、表 1 和表 4。内部特征的干预结果对应社群评价任务。
