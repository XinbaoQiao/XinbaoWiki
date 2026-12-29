---
type: 研究方向
title: 可信 AI
description: 模型在听取其他模型的建议时，需要区分新的证据和反复出现的错误，才能作出可靠判断。
tags:
  - zh
  - research
  - trustworthy-ai
  - area
  - 研究方向
timestamp: '2026-05-05T23:25:14+08:00'
modified: '2026-12-29T18:52:49.063Z'
content_hash: 'sha256:49f909abc20abe67599b253a15511a2062e3f5bf2588d50f636e5f4dbbb833b5'
reviewed_at: '2026-12-29T18:53:22.421Z'
review_due: '2027-06-27'
language: zh
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-29T18:53:22.421Z'
  reviewDue: '2027-06-27'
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
使用模型的人和受到决策影响的人，都需要知道何时应当质疑模型。[乔鑫宝](./Qiao_Xinbao_zh.md)的**可信 AI** 研究关注模型在什么条件下会出错、哪些证据影响判断，以及怎样纠正错误。更长远的目标是让复核真正发挥作用。人们应当能找到值得质疑的前提，提供反驳它的证据，并看出模型是否因为这条证据而改变了决定。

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
