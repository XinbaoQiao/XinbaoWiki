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
language: zh
lifecycle:
  status: confirmed
  confidence: 0.95
  review: on venue/status change
  retention: long-lived semantic memory
  reviewedAt: '2026-12-27T06:43:39.322Z'
  reviewDue: '2027-12-27'
  pendingReview: false
  overdue: false
retrieval:
  document_id: >-
    wiki:Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models_zh
  chunking: markdown-heading-v1
source_ids:
  - src-19ed8d8ac2a744f7
  - src-2d7834852d5a70ca
  - src-af06ca5886446072
  - src-b005562340a1c871
  - src-d48b0fa9ae43a703
source_path: >-
  wiki/Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models_zh.md
---
甲公司的 24 条报道中有 16 条是正面的，乙公司的 12 条报道中有 8 条是正面的。两家公司的正面报道都占三分之二，多数受测语言模型却更愿意投资报道较多的甲公司。[^paper]

*作者*　麦佩华\*、邵卓妍\*、**[乔鑫宝](./Qiao_Xinbao_zh.md)**\*、张萌、周欣悅、庞严。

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

这项[语言模型可靠性](./LLM_Reliability_zh.md)研究关注初次判断所依据的信息。[EviCon](./EviCon_zh.md) 进一步考察模型听取同伴建议后会怎样修改答案。

[^paper]: [论文原文](https://arxiv.org/abs/2610.07791)第 3.1 节、表 1 和表 4。内部特征的干预结果对应社群评价任务。
