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
modified: '2026-12-26T13:34:25.241Z'
content_hash: 'sha256:fbb2b4c4143e775c6a746f896a70b85ec9dd62e77bcba69ac29779ffb4fc94bb'
reviewed_at: '2026-12-26T13:35:40.370Z'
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
两家公司的正面报道占比相同，其中一家却更常见诸报端。语言模型会因此更看好这家公司吗？在三项改编自心理学实验的任务中，受测模型往往比人类参与者更容易看出缺乏依据的关联，具体表现因模型和任务而异。[^paper]

该论文由麦佩华\*、邵卓妍\*、**[[Xinbao_Qiao|乔鑫宝]]**\*、张萌、周欣悅、庞严合著，获 NeurIPS 2026 录用。

\* 共同第一作者。

## 概述

研究改编经典心理实验，设置社群关联（community correlation）、投资关联（investment correlation）和阴谋信念（conspiracy belief）三个任务，并直接比较大语言模型与人类参与者的行为。

两项关联任务改变各个社群或公司出现的次数，同时保持正负信息比例一致。阴谋信念任务则要求参与者判断几件含义模糊的事件之间是否存在因果联系。

作者还使用稀疏自编码器（SAE），比较模型对成对提示的内部响应。结果显示，一些与频率感知和分析性推理有关的特征与这类错觉推断相关。[^paper]

## 关键启示

- **出现次数可以改变判断。** 固定正负信息的比例，再改变报道数量，就能检验模型是否更偏爱熟悉的群体。
- **事件之间的联系需要单独举证。** 即使模型对两件事的描述都准确，它仍可能误判其中一件事是另一件事的起因。
- **内部特征提供了可检验的线索。** SAE 分析找到了与受测模型判断相关的特征。要确定这些特征是否导致了误判，还需要进一步证据。

[^paper]: [arXiv:2610.07791](https://arxiv.org/abs/2610.07791).

## 定位

在[[Trustworthy_AI|可信 AI]] 方向，这项[[LLM_Reliability|大语言模型可靠性]]研究考察模型作出初始判断时如何权衡证据。另一项研究 [[EviCon]] 考察模型在什么情况下会因同伴的建议修改答案。
