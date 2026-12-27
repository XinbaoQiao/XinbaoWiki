---
type: 研究概念
title: 样本选择偏差
description: 训练或评测中所选样本与目标总体之间的系统性差异。
tags:
  - zh
  - research
  - concept
  - 研究概念
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-27T11:36:31.737Z'
content_hash: 'sha256:e9df9218aa10eedffcc8b604629f61cb5366acb457d6da44c2d148bcf8a6ef6d'
reviewed_at: '2026-12-27T11:37:02.924Z'
review_due: '2027-06-25'
name: 样本选择偏差
language: zh
summary: 训练或评测中所选样本与目标总体之间的系统性差异。
occupation: 研究概念
research_parent: Data_Selection_zh
show_summary: false
translation_of: Sample_Selection_Bias
---
**样本选择偏差** 发生在被选用于训练或评估的数据不能代表模型应处理的人群或目标分布时。当模型反复使用生成数据或本地筛选的数据训练时，选择偏差可能逐代累积。

## 样本代表性

筛选后留下的样本即使逐条看都很合理，也可能缺少一整个类别。在[[Synthetic_Data_and_Model_Collapse|合成数据]]训练中，这种遗漏会影响下一代模型能接触到的样本范围。

## 合成数据的反复筛选

[[Xinbao_Qiao|乔鑫宝]]等人在 ICML 2026 的[[When_Sample_Selection_Bias_Precipitates_Model_Collapse|样本选择偏差与模型坍缩研究]]中考察了真实参考数据有限的筛选器。罕见样本一旦反复被剔除，后续模型生成这类样本的机会就会进一步减少。[[AI_and_Networks|网络]]中其他站点的观测可以补充本地参考数据。

## 参见

- [[Data_Selection|数据选择]]
- [[Model_Collapse|模型坍缩]]
