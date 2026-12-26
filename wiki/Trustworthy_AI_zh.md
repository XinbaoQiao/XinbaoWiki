---
type: 研究方向
title: 可信 AI
description: 模型判断的证据、不同群体的误差差异，以及条件变化下的稳定性。
tags:
  - zh
  - research
  - area
  - 研究方向
timestamp: '2026-05-05T23:25:14+08:00'
modified: '2026-12-26T13:35:38.637Z'
content_hash: 'sha256:c2e4f419d81673db38bdbe1d7f65ed8e13831749a148cb4c6c79961c71db23c0'
reviewed_at: '2026-12-26T13:35:40.380Z'
review_due: '2027-06-24'
name: 可信 AI
language: zh
summary: 模型判断的证据、不同群体的误差差异，以及条件变化下的稳定性。
occupation: 研究方向
image: /topics/trustworthy-ai.webp?v=b961b5591406
image_alt: 放大镜下，金色菱形通过深蓝色连线与周围的青色圆点相连。
image_caption: 审查模型的判断时，需要追溯支撑它的证据。
research_parent: Research_zh
short_title: 可信 AI
show_summary: false
translation_of: Trustworthy_AI
---
**可信 AI** 研究模型的判断在什么条件下经得起检验。系统的平均表现很好，某个群体仍可能频繁遇到错误。模型也可能碰巧答对，一旦换个情境，原有的推断就不再成立。

## 研究问题

1. **[[LLM_Reliability|语言模型可靠性]]** 新证据何时足以改变答案？怎样区分有观测依据的推断和偶然看出的规律？
2. **[[Fairness_and_Robustness|公平性与鲁棒性]]** 谁承担了更多错误？数据、标签或使用环境改变后，原有表现能否维持？

## 怎样检验一种解释

[[Interpretability|可解释性]]研究可以提出模型依赖哪些信息的假设。检验时，可以有针对性地改变这些信息，尽量保持其他条件相同。如果要判断一条数据的影响是否已被消除，参照对象是从未使用该记录的模型。[[Certified_Data_Removal|认证数据删除]]进一步明确了比较的条件和允许的偏差。

## 代表性研究

乔鑫宝与合作者比较了人与语言模型如何解读[[Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models|随机观测]]。另一项研究 [[EviCon]] 分别统计了同伴建议让模型改对和改错的次数。关于[[Soft_Weighted_Machine_Unlearning|样本重加权]]的工作则考察训练干预如何影响群体间的差异和模型的鲁棒性。

## 参见

- [[Machine_Unlearning|机器遗忘]]
- [[Data_Selection|数据选择]]
- [[Projects|研究项目]]
