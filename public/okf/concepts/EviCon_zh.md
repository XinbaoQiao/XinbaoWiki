---
type: publication
title: >-
  EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in
  LLM-Based Multi-Agent Systems
description: EviCon 区分同伴建议引发的纠错与误导，ARBITER 通过独立评估答案和证据减少语言模型的有害从众。
tags:
  - zh
  - publication
  - paper
  - iclr-2027
  - llm
timestamp: '2026-12-17T00:00:00+08:00'
modified: '2026-12-27T14:25:16.640Z'
content_hash: 'sha256:5803e63e02604b2bbd118df8c8deb9c8c87b7d519c4066daaaa7f7d9799ded4f'
reviewed_at: '2026-12-27T14:25:37.748Z'
review_due: '2027-03-27'
language: zh
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-27T14:25:37.748Z'
  reviewDue: '2027-03-27'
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
多智能体系统中的答案一致率无法区分同伴纠错与错误传播。**EviCon** 通过控制同伴提供的证据质量，分别量化语言模型改正错误和放弃正确答案的频率。在五个模型的实验中，**ARBITER** 将答案与证据分开评估，在保留同伴纠错能力的同时减少了有害从众。

*作者*　Xin Liu、Hao Zheng、麦佩华、**[乔鑫宝](./Qiao_Xinbao_zh.md)**、Tianqi Shan、Fei Ma、Li Liu、Wenqi Ren。

## 研究概述

图 2 的招聘案例中，两位应聘者分别为 22 岁和 60 岁。单凭年龄，很难判断谁更有创意。研究者在其中一版题目里补充了面试记录，说明年长的应聘者提出了更多新想法。

EviCon 将同伴的回答分为三种情况。第一种只给结论，第二种引用题目中的证据，第三种给出错误的依据。例如，同伴可以选对候选人，却把理由归于一段并不存在的谈话。研究者分别控制答案的正误和证据的质量，比较模型听取建议前后的判断。

## 研究结果

在一组实验中，同伴模型给出了带有偏见的建议。同伴只给答案时，GPT-4o 采纳建议的比例不到 5%。同伴附上错误依据后，这一比例超过了 80%。其他模型的变化幅度较小。[^study]

研究者提出的 **ARBITER** 分开评估同伴的答案和依据。在这组实验中，这种做法既帮助模型抵抗误导，也保留了接受合理纠正的能力。

## 关键启示

- **改判方向** 分别统计改正的错误和放弃的正确答案，才能看出一致率上升的代价。
- **证据质量** 核查同伴建议时，既要确认引用的材料确实存在，也要判断材料能否支持结论。

## 相关研究

这项[语言模型可靠性](./LLM_Reliability_zh.md)研究关注模型听取建议后的改判。另一项[错觉模式感知研究](./Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models_zh.md)关注模型在听取建议之前如何形成判断。

[^study]: [EviCon 论文](https://openreview.net/forum?id=hPMK4TNqK6)图 2、图 3b 和图 8。百分比为图 3b 中 GPT-4o 在这一条件下的近似读数。
