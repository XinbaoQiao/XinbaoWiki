---
type: 研究方向
title: 可信 AI
description: 乔鑫宝研究语言模型的推断偏差、错误在多智能体系统中的传播，以及纠正特定行为的干预方法。
tags:
  - zh
  - research
  - trustworthy-ai
  - area
  - 研究方向
timestamp: '2026-05-05T23:25:14+08:00'
modified: '2026-12-27T14:25:16.727Z'
content_hash: 'sha256:80946d55d6715df551184486df9af44f81b7b4019bc7969ea3bc80c6d54e41c9'
reviewed_at: '2026-12-27T14:25:37.748Z'
review_due: '2027-06-25'
language: zh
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
  document_id: 'wiki:Trustworthy_AI_zh'
  chunking: markdown-heading-v1
source_ids:
  - src-998b6c4324199ad3
  - src-b005562340a1c871
  - src-ea6243f5808c707b
source_path: wiki/Trustworthy_AI_zh.md
---
**可信 AI** 研究模型的可靠性、可解释性和可控性。[乔鑫宝](./Qiao_Xinbao_zh.md)关注语言模型在证据不足或相互矛盾时的判断偏差，以及多智能体协作中错误的传播与纠正。

## 可靠性

同样的总体准确率可能对应截然不同的错误。研究者可以固定题目、改变模型收到的建议，也可以固定模型、比较不同群体的错误率。

1. **[语言模型可靠性](./LLM_Reliability_zh.md)** 模型可能把噪声误判为规律，也可能因接受错误建议而放弃正确答案。
2. **[公平性与鲁棒性](./Fairness_and_Robustness_zh.md)** 比较各群体的错误类型和发生频率，可以识别群体间的差异。改变测试条件则有助于评估模型对数据变化的敏感程度。

## 可解释性

[可解释性](./Interpretability_zh.md)研究检验一个因素是否真的影响了预测。例如，若某条训练样本被认为促使模型作出错误判断，就可以降低它的权重，观察预测是否随之改变，再与解释给出的预期比较。

## 可控性

可控性研究考察模型能否按预期改变特定行为，同时保留其他能力。例如，研究者可以调整训练样本的权重，尝试缩小群体间的误差差距，同时检验其他群体的预测准确率是否受到影响。检验删除效果时，参照对象是从未使用该记录的模型。[认证数据删除](./Certified_Data_Removal_zh.md)进一步明确了比较的条件和允许的偏差。

## 论文

[乔鑫宝](./Qiao_Xinbao_zh.md)与合作者通过人机对照实验研究了频次差异引起的虚假关联推断，并干预模型内部特征，检验这些特征对判断的影响。在多智能体系统中，团队提出 EviCon 框架，分别量化同伴建议引发的纠错和误导。

| 论文 | 会议 |
| --- | --- |
| [EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems](./EviCon_zh.md) | [ICLR 2027](https://iclr.cc/Conferences/2027)，2027年4月26日至30日，美国加州旧金山。 |
| [Illusory Pattern Perception Drives Spurious Inference in Large Language Models](./Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models_zh.md) | [NeurIPS 2026](https://neurips.cc/Conferences/2026)，2026年12月6日至12日，澳大利亚悉尼（主会场）。 |
| [Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness](./Soft_Weighted_Machine_Unlearning_zh.md) | [AAAI 2026](https://aaai.org/conference/aaai/aaai-26/)，2026年1月20日至27日，新加坡。 |

## 参见

- [机器遗忘](./Machine_Unlearning_zh.md)
- [数据选择](./Data_Selection_zh.md)
