---
type: 研究方向
title: 可信 AI
description: 研究模型判断的可靠性、可解释性与可控性。
tags:
  - zh
  - research
  - trustworthy-ai
  - area
  - 研究方向
timestamp: '2026-05-05T23:25:14+08:00'
modified: '2026-12-27T11:36:31.747Z'
content_hash: 'sha256:572fe9578f702d0201bade8b1a66ec5c9e4cd6b65000c9827f22a21f4bcaa575'
reviewed_at: '2026-12-27T11:37:02.924Z'
review_due: '2027-06-25'
language: zh
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-27T11:37:02.924Z'
  reviewDue: '2027-06-25'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Trustworthy_AI_zh'
  chunking: markdown-heading-v1
source_ids:
  - src-998b6c4324199ad3
  - src-b005562340a1c871
  - src-ea6243f5808c707b
source_path: wiki/Trustworthy_AI_zh.md
---
**可信 AI** 研究模型判断的可靠性、可解释性和可控性。[乔鑫宝](./Qiao_Xinbao_zh.md)关注模型在证据变化时的表现、影响判断的关键因素，以及干预能否改善目标行为并保留其他能力。

## 可靠性

可靠性研究考察证据、用户群体或使用环境发生变化时，模型的判断是否仍然准确。总体准确率相近的模型，在特定条件下可能犯截然不同的错误。

1. **[语言模型可靠性](./LLM_Reliability_zh.md)** 模型可能把噪声误判为规律，也可能因接受错误建议而放弃正确答案。
2. **[公平性与鲁棒性](./Fairness_and_Robustness_zh.md)** 比较各群体的错误类型和发生频率，可以识别群体间的差异。改变测试条件则有助于评估模型对数据变化的敏感程度。

## 可解释性

[可解释性](./Interpretability_zh.md)研究关注模型作出预测的依据。通过训练数据归因，研究者可以找出可能影响某次预测的样本，再调整这些样本的权重，检验预测的实际变化是否符合解释给出的预期。

## 可控性

可控性研究考察模型能否按预期改变特定行为，同时保留其他能力。例如，研究者可以调整训练样本的权重，尝试缩小群体间的误差差距，同时检验其他群体的预测准确率是否受到影响。检验删除效果时，参照对象是从未使用该记录的模型。[认证数据删除](./Certified_Data_Removal_zh.md)进一步明确了比较的条件和允许的偏差。

## 论文

[乔鑫宝](./Qiao_Xinbao_zh.md)的语言模型研究考察模型初次判断的依据，以及同伴建议对改判的影响。他在训练数据方面的工作则考察调整样本权重能否在保持准确率的同时，缩小群体差距或提高鲁棒性。

| 论文 | 会议 |
| --- | --- |
| [EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems](./EviCon_zh.md) | [ICLR 2027](https://iclr.cc/Conferences/2027)，2027年4月26日至30日，美国加州旧金山。 |
| [Illusory Pattern Perception Drives Spurious Inference in Large Language Models](./Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models_zh.md) | [NeurIPS 2026](https://neurips.cc/Conferences/2026)，2026年12月6日至12日，澳大利亚悉尼（主会场）。 |
| [Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness](./Soft_Weighted_Machine_Unlearning_zh.md) | [AAAI 2026](https://aaai.org/conference/aaai/aaai-26/)，2026年1月20日至27日，新加坡。 |

## 参见

- [机器遗忘](./Machine_Unlearning_zh.md)
- [数据选择](./Data_Selection_zh.md)
