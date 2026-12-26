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
modified: '2026-12-26T18:29:47.237Z'
content_hash: 'sha256:a11e21b14c83d1ed03756f19ac52de61cba92038d19d85e74910b5d43e40b0b8'
reviewed_at: '2026-12-26T18:29:48.841Z'
review_due: '2027-06-24'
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

同一个模型在大型机构表现良好，在小型机构却可能频繁出错。每条记录权重相同时，结果反映全部记录上的平均表现。每家机构权重相同时，结果反映各机构表现的平均水平。这两个平均值都可能掩盖特定群体的高错误率。

## 评估分歧的来源

低分可能源于样本有误、标准不同，也可能只是评估者缺少相关经验。让各方判断同一批样本，有助于查明分歧的来源。各方接触的群体不同时，[[Distributed_Wasserstein_Barycenter|共同的参考分布]]可以扩大覆盖范围。如果大家恰好漏掉了同一类情况，即使意见一致，也很难发现这个盲点。

## 代表性研究

乔鑫宝等人在合成数据验证研究中比较了本地参照与多方参照，追踪误删罕见样本对后续几代模型的影响。

| 论文 | 会议 |
| --- | --- |
| [[When_Sample_Selection_Bias_Precipitates_Model_Collapse|When Sample Selection Bias Precipitates Model Collapse]] | [ICML 2026](https://icml.cc/Conferences/2026)，2026年7月6日至11日，韩国首尔。 |

## 参见

- [[Data_Silos|数据孤岛]]
- [[Synthetic_Data_and_Model_Collapse|合成数据]]
