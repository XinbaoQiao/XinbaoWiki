---
type: 研究专题
title: 大语言模型可靠性
description: 语言模型可靠性研究考察模型能否依据证据作出判断、识别不确定性并抵抗误导性信息。
tags:
  - zh
  - research
  - llm
  - topic
  - 研究专题
timestamp: '2026-05-05T23:25:14+08:00'
modified: '2026-12-27T14:25:16.703Z'
content_hash: 'sha256:950b8e30d326cb56d9832015801aa66dedbf6b1874d52b41685d2bc69e1653a8'
reviewed_at: '2026-12-27T14:25:37.748Z'
review_due: '2027-06-25'
language: zh
aliases:
  - LLM 可靠性
  - 大语言模型可靠性评估
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-27T14:25:37.748Z'
  reviewDue: '2027-06-25'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:LLM_Reliability_zh'
  chunking: markdown-heading-v1
source_ids:
  - src-11be10768dbb7de0
  - src-44708abf72c85407
  - src-8e21f24eb6b80d2c
  - src-b005562340a1c871
  - src-ea6243f5808c707b
source_path: wiki/LLM_Reliability_zh.md
---
**大语言模型可靠性**研究模型在证据不完整、输入分布变化或外部信息相互矛盾时的判断表现。独立推断中的偏差和交互过程中传播的错误可能导致相同的最终答案，需要分别评估。

## 证据与答案修正

同一组观测可能支持几种不同的解释，这时模型可以表达不确定性或暂缓作答。新证据出现后，评估者可以对照模型前后的答案。听取建议可能让模型改正错误，也可能让它放弃正确答案。只看最终的一致率，很难分辨这两种变化。

## 基准评测的有效性

TruthfulQA 检查模型是否会复述人们常有的误解。另有研究指出，只按准确率评价会在证据不足时奖励猜测。[^truthfulness] 如果预训练数据包含测试题，得分还可能偏高。衡量这种数据集泄漏，有助于判断模型是见过题目，还是能够处理新问题。[^leakage]

## 代表性研究

[乔鑫宝](./Qiao_Xinbao_zh.md)在[新加坡国立大学重庆研究院](./NUSRI_CQ_zh.md)实习期间研究了语言模型可靠性和[合成数据评估](./Synthetic_Data_and_Model_Collapse_zh.md)。他与合作者对语言模型的研究涵盖独立推断与多智能体协作。

- **独立推断**。三项人机对照实验揭示了语言模型推断虚假关联的倾向。研究者通过稀疏自编码器和特征干预，检验与出现频次相关的内部表征对判断的影响。
- **多智能体协作**。EviCon 分别量化同伴建议引发的纠错与误导。ARBITER 独立评估答案和证据，在五个模型的实验中减少了有害从众。

| 论文 | 会议 |
| --- | --- |
| [EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems](./EviCon_zh.md) | [ICLR 2027](https://iclr.cc/Conferences/2027)，2027年4月26日至30日，美国加州旧金山。 |
| [Illusory Pattern Perception Drives Spurious Inference in Large Language Models](./Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models_zh.md) | [NeurIPS 2026](https://neurips.cc/Conferences/2026)，2026年12月6日至12日，澳大利亚悉尼（主会场）。 |

## 参见

- [可解释性](./Interpretability_zh.md)

[^truthfulness]: Lin、Hilton 与 Evans 提出的 [TruthfulQA](https://aclanthology.org/2022.acl-long.229/) 用于衡量模型是否会模仿常见错误信念。Kalai 等人随后在 [Nature 2026 论文](https://www.nature.com/articles/s41586-026-10549-w)中说明，下一词预测和只看准确率的评估可能奖励缺乏依据的猜测，并提出把弃答激励写入评估规则。

[^leakage]: Choi 等人的 ICML 2025 论文 [“How Contaminated Is Your Benchmark? Measuring Dataset Leakage in Large Language Models with Kernel Divergence”](https://proceedings.mlr.press/v267/choi25b.html)指出，评测集与预训练数据重叠会抬高评估指标，并在受控污染实验中研究了测量这种泄漏的方法。
