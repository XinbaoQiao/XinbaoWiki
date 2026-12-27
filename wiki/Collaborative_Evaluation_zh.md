---
type: 研究概念
title: 协作评估
description: 多个站点用各自的观测核验同一批样本，帮助区分生成错误与本地少见的有效样本。
tags:
  - zh
  - research
  - concept
  - 研究概念
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-27T14:25:16.621Z'
content_hash: 'sha256:8f9e0298a1b5072eb3e3882c5dd6b10ae81d8adbd0b1aa7a3df96e404ce89bbe'
reviewed_at: '2026-12-27T14:25:37.748Z'
review_due: '2027-06-25'
name: 协作评估
language: zh
summary: 多个站点用各自的观测核验同一批样本，帮助区分生成错误与本地少见的有效样本。
occupation: 研究概念
image: /topics/collaborative-evaluation.webp?v=63fa3f52f42a
image_alt: 放大镜中的黄色条纹鱼只出现在两张观察记录中的一张。
image_caption: 一种鱼没有出现在本地记录里，另一处的观察者却可能经常见到。
research_parent: Data_Centric_Machine_Learning_zh
short_title: 协作评估
show_summary: false
translation_of: Collaborative_Evaluation
---
**协作评估**由多个参与方共同检验模型、预测结果或数据质量。一个站点认为不可信的样本，可能只是当地很少见。要解释不同站点的评分差异，需要分清各自见过哪些样本、采用了什么标准。

## 样本权重与群体代表性

同一个模型在大型机构表现良好，在小型机构却可能频繁出错。如果每条记录的权重相同，记录较多的机构对总分影响更大。如果每家机构的权重相同，总分就是各机构得分的平均值。这两个平均值都可能掩盖特定群体的高错误率。

## 评估分歧的来源

低分可能源于样本有误、标准不同，也可能只是评估者缺少相关经验。让各方判断同一批样本，有助于查明分歧的来源。各方接触的群体不同时，[[Distributed_Wasserstein_Barycenter|共同的参考分布]]可以扩大覆盖范围。如果大家恰好漏掉了同一类情况，即使意见一致，也很难发现这个盲点。

## 代表性研究

[[Xinbao_Qiao|乔鑫宝]]与合作者研究了参考数据分散在多个站点时的合成样本筛选。团队利用各站点的局部分布构建 Wasserstein 参考分布，减轻单个站点的样本偏差。在各站点类别比例不同的图像实验中，采用共同参照缓解了递归训练中的多样性流失。

| 论文 | 会议 |
| --- | --- |
| [[When_Sample_Selection_Bias_Precipitates_Model_Collapse|When Sample Selection Bias Precipitates Model Collapse]] | [ICML 2026](https://icml.cc/Conferences/2026)，2026年7月6日至11日，韩国首尔。 |

## 参见

- [[Data_Silos|数据孤岛]]
- [[Synthetic_Data_and_Model_Collapse|合成数据]]
