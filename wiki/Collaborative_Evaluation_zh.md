---
type: 研究概念
title: 协作评估
description: 观测范围与判断标准不同的参与方对模型、预测结果和样本质量的共同评估。
tags:
  - zh
  - research
  - concept
  - 研究概念
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-27T11:36:31.680Z'
content_hash: 'sha256:067d958b467d4b4995905faafa1cb7a188a4e7a1aa72238f035da9a02f7eb57e'
reviewed_at: '2026-12-27T11:37:02.924Z'
review_due: '2027-06-25'
name: 协作评估
language: zh
summary: 观测范围与判断标准不同的参与方对模型、预测结果和样本质量的共同评估。
occupation: 研究概念
image: /topics/collaborative-evaluation.webp?v=63fa3f52f42a
image_alt: 放大镜中的黄色条纹鱼只出现在两张观察记录中的一张。
image_caption: 一种鱼没有出现在本地记录里，另一处的观察者却可能经常见到。
research_parent: Data_Centric_Machine_Learning_zh
short_title: 协作评估
show_summary: false
translation_of: Collaborative_Evaluation
---
**协作评估**是一种综合多方证据来判断模型表现、预测结果或样本质量的方法。各方接触的群体和环境可能不同，对错误的判定标准也可能有差异。

## 样本权重与群体代表性

同一个模型在大型机构表现良好，在小型机构却可能频繁出错。如果每条记录的权重相同，记录较多的机构对总分影响更大。如果每家机构的权重相同，总分就是各机构得分的平均值。这两个平均值都可能掩盖特定群体的高错误率。

## 评估分歧的来源

低分可能源于样本有误、标准不同，也可能只是评估者缺少相关经验。让各方判断同一批样本，有助于查明分歧的来源。各方接触的群体不同时，[[Distributed_Wasserstein_Barycenter|共同的参考分布]]可以扩大覆盖范围。如果大家恰好漏掉了同一类情况，即使意见一致，也很难发现这个盲点。

## 代表性研究

[[Xinbao_Qiao|乔鑫宝]]等人在合成数据验证研究中比较了本地参照与多方参照，追踪误删罕见样本对后续几代模型的影响。

| 论文 | 会议 |
| --- | --- |
| [[When_Sample_Selection_Bias_Precipitates_Model_Collapse|When Sample Selection Bias Precipitates Model Collapse]] | [ICML 2026](https://icml.cc/Conferences/2026)，2026年7月6日至11日，韩国首尔。 |

## 参见

- [[Data_Silos|数据孤岛]]
- [[Synthetic_Data_and_Model_Collapse|合成数据]]
