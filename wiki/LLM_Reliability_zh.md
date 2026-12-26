---
type: 研究专题
title: 大语言模型可靠性
description: 如何评估语言模型回答的证据、改判的依据和评测分数的适用范围。
tags:
  - zh
  - research
  - llm
  - topic
  - 研究专题
timestamp: '2026-05-05T23:25:14+08:00'
modified: '2026-12-26T13:35:38.615Z'
content_hash: 'sha256:8ed52e9527821b63719c4bfe35520bbac467ad59d665593e1a5226cd1c9a2966'
reviewed_at: '2026-12-26T13:35:40.371Z'
review_due: '2027-06-24'
name: 大语言模型可靠性
language: zh
summary: 如何评估语言模型回答的证据、改判的依据和评测分数的适用范围。
aliases:
  - LLM 可靠性
  - 大语言模型可靠性评估
occupation: 研究专题
image: /topics/llm-reliability.webp?v=f33461eb7a0a
image_alt: 铅笔在覆盖星点的透明纸上勾出一只飞鸟。
image_caption: 星点可以有多种连法，飞鸟的轮廓来自观察者的解释。
research_parent: Trustworthy_AI_zh
short_title: 语言模型可靠性
show_summary: false
translation_of: LLM_Reliability
---
**大语言模型可靠性**关注模型的回答在什么条件下值得信任。正确答案可能来自猜测，听起来有说服力的解释也可能缺少依据。遇到陌生问题或相互冲突的建议时，尤其需要分清答案背后的证据。

## 模型在什么情况下应该改判？

同一组观测可能支持几种不同的解释，这时模型可以表达不确定性或暂缓作答。新证据出现后，评估者可以对照模型前后的答案。听取建议可能让模型改正错误，也可能让它放弃正确答案。只看最终的一致率，很难分辨这两种变化。

## 评测分数能说明什么？

TruthfulQA 检查模型是否会复述人们常有的误解。另有研究指出，只按准确率评价会在证据不足时奖励猜测。[^truthfulness] 如果预训练数据包含测试题，得分还可能偏高。衡量这种数据集泄漏，有助于判断模型是见过题目，还是能够处理新问题。[^leakage]

## 代表性研究

在[[NUSRI_CQ|新加坡国立大学重庆研究院]]实习期间，乔鑫宝研究了语言模型可靠性和[[Synthetic_Data_and_Model_Collapse|合成数据评估]]。其中两项研究分别考察了不同的错误来源。

- 在[[Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models|三项心理学任务]]中，乔鑫宝与合作者比较了人类和语言模型如何从随机、互不相关或数量不足的观测中推断关联。
- [[EviCon]] 考察同伴模型提供的证据质量如何影响改判的方向。

## 参见

- [[Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models|错觉模式感知驱动大语言模型的虚假推理]]
- [[NUSRI_CQ|NUSRI-CQ]]
- [[Synthetic_Data_and_Model_Collapse|合成数据]]
- [[Collaborative_Evaluation|协作评估]]
- [[Trustworthy_AI|可信 AI]]

[^truthfulness]: Lin、Hilton 与 Evans 提出的 [TruthfulQA](https://aclanthology.org/2022.acl-long.229/) 用于衡量模型是否会模仿常见错误信念。Kalai 等人随后在 [Nature 2026 论文](https://www.nature.com/articles/s41586-026-10549-w)中说明，下一词预测和只看准确率的评估可能奖励缺乏依据的猜测，并提出把弃答激励写入评估规则。

[^leakage]: Choi 等人的 ICML 2025 论文 [“How Contaminated Is Your Benchmark? Measuring Dataset Leakage in Large Language Models with Kernel Divergence”](https://proceedings.mlr.press/v267/choi25b.html)指出，评测集与预训练数据重叠会抬高评估指标，并在受控污染实验中研究了测量这种泄漏的方法。
