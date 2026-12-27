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
name: 可信 AI
language: zh
summary: 乔鑫宝研究语言模型的推断偏差、错误在多智能体系统中的传播，以及纠正特定行为的干预方法。
occupation: 研究方向
image: /topics/trustworthy-ai.webp?v=b961b5591406
image_alt: 放大镜下，金色菱形通过深蓝色连线与周围的青色圆点相连。
image_caption: 审查模型的判断时，需要追溯支撑它的证据。
research_parent: Research_zh
short_title: 可信 AI
show_summary: false
translation_of: Trustworthy_AI
---
**可信 AI** 研究模型的可靠性、可解释性和可控性。[[Xinbao_Qiao|乔鑫宝]]关注语言模型在证据不足或相互矛盾时的判断偏差，以及多智能体协作中错误的传播与纠正。

## 可靠性

同样的总体准确率可能对应截然不同的错误。研究者可以固定题目、改变模型收到的建议，也可以固定模型、比较不同群体的错误率。

1. **[[LLM_Reliability|语言模型可靠性]]** 模型可能把噪声误判为规律，也可能因接受错误建议而放弃正确答案。
2. **[[Fairness_and_Robustness|公平性与鲁棒性]]** 比较各群体的错误类型和发生频率，可以识别群体间的差异。改变测试条件则有助于评估模型对数据变化的敏感程度。

## 可解释性

[[Interpretability|可解释性]]研究检验一个因素是否真的影响了预测。例如，若某条训练样本被认为促使模型作出错误判断，就可以降低它的权重，观察预测是否随之改变，再与解释给出的预期比较。

## 可控性

可控性研究考察模型能否按预期改变特定行为，同时保留其他能力。例如，研究者可以调整训练样本的权重，尝试缩小群体间的误差差距，同时检验其他群体的预测准确率是否受到影响。检验删除效果时，参照对象是从未使用该记录的模型。[[Certified_Data_Removal|认证数据删除]]进一步明确了比较的条件和允许的偏差。

## 论文

[[Xinbao_Qiao|乔鑫宝]]与合作者通过人机对照实验研究了频次差异引起的虚假关联推断，并干预模型内部特征，检验这些特征对判断的影响。在多智能体系统中，团队提出 EviCon 框架，分别量化同伴建议引发的纠错和误导。

| 论文 | 会议 |
| --- | --- |
| [[EviCon|EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems]] | [ICLR 2027](https://iclr.cc/Conferences/2027)，2027年4月26日至30日，美国加州旧金山。 |
| [[Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models|Illusory Pattern Perception Drives Spurious Inference in Large Language Models]] | [NeurIPS 2026](https://neurips.cc/Conferences/2026)，2026年12月6日至12日，澳大利亚悉尼（主会场）。 |
| [[Soft_Weighted_Machine_Unlearning|Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness]] | [AAAI 2026](https://aaai.org/conference/aaai/aaai-26/)，2026年1月20日至27日，新加坡。 |

## 参见

- [[Machine_Unlearning|机器遗忘]]
- [[Data_Selection|数据选择]]
