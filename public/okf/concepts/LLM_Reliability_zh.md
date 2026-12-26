---
type: 研究概念
title: 大语言模型可靠性
description: 语言模型何时会从噪声中推断出关联，又为何会在误导性证据面前放弃正确答案。
tags:
  - zh
  - research
  - concept
  - 研究概念
  - llm
timestamp: '2026-05-05T23:25:14+08:00'
modified: '2026-12-26T12:06:57.921Z'
content_hash: 'sha256:5042233000e07d7769440bfce30b3393bb6cafbd7e79362113c862f67d9fa74b'
reviewed_at: '2026-12-26T12:07:08.287Z'
review_due: '2027-06-24'
language: zh
aliases:
  - LLM 可靠性
  - 大语言模型可靠性评估
lifecycle:
  status: active
  confidence: 0.8
  review: periodic or when linked evidence changes
  retention: semantic memory with quality warnings
  reviewedAt: '2026-12-26T12:07:08.287Z'
  reviewDue: '2027-06-24'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:LLM_Reliability_zh'
  chunking: markdown-heading-v1
source_ids:
  - src-11be10768dbb7de0
  - src-44708abf72c85407
  - src-8e21f24eb6b80d2c
source_path: wiki/LLM_Reliability_zh.md
---
证据不足时，大语言模型能否保留判断？有了更好的证据，它又能否及时改正答案？乔鑫宝等人的研究考察了两种错误，一种来自模型自己在噪声中发现的虚假关联，另一种来自对其他模型解释的过度信任。

在[新加坡国立大学重庆研究院](./NUSRI_CQ_zh.md)实习期间，乔鑫宝也研究了[合成数据评估](./Synthetic_Data_and_Model_Collapse_zh.md)。这两类研究都需要判断，现有证据是否足以支持一个答案或接受一条样本。

## 从噪声中看出规律

乔鑫宝等人通过[三项心理学任务](./Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models_zh.md)，比较人类和语言模型如何解读随机、互不相关或数量不足的观察结果。模型有时能给出听起来很合理的解释，现有证据却不足以支持它推断出的关系。

## 另一个模型提出异议时

[EviCon](./EviCon_zh.md) 记录模型听取同伴建议前后的答案。两组模型最终的一致率可能相同，但一组纠正了原先的错误，另一组却放弃了正确答案。区分这两种变化，才能判断建议究竟起了什么作用。

## 评测分数能说明什么

TruthfulQA 检查模型是否会复述人们常有的误解。另有研究指出，只按准确率评价会在证据不足时奖励猜测。[^truthfulness] 如果预训练数据包含测试题，得分还可能偏高。衡量这种数据集泄漏，有助于判断模型是见过题目，还是能够处理新问题。[^leakage]

## 参见

- [错觉模式感知驱动大语言模型的虚假推理](./Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models_zh.md)
- [NUSRI-CQ](./NUSRI_CQ_zh.md)
- [合成数据](./Synthetic_Data_and_Model_Collapse_zh.md)
- [协作评估](./Collaborative_Evaluation_zh.md)
- [可信 AI](./Trustworthy_AI_zh.md)

[^truthfulness]: Lin、Hilton 与 Evans 提出的 [TruthfulQA](https://aclanthology.org/2022.acl-long.229/) 用于衡量模型是否会模仿常见错误信念。Kalai 等人随后在 [Nature 2026 论文](https://www.nature.com/articles/s41586-026-10549-w)中说明，下一词预测和只看准确率的评估可能奖励缺乏依据的猜测，并提出把弃答激励写入评估规则。

[^leakage]: Choi 等人的 ICML 2025 论文 [“How Contaminated Is Your Benchmark? Measuring Dataset Leakage in Large Language Models with Kernel Divergence”](https://proceedings.mlr.press/v267/choi25b.html)指出，评测集与预训练数据重叠会抬高评估指标，并在受控污染实验中研究了测量这种泄漏的方法。
