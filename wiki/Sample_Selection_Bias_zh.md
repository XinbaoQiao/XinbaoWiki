---
type: 研究概念
title: 样本选择偏差
description: 有些类别比其他类别更容易入选，训练集或评测集就可能无法代表模型实际面对的人群。
tags:
  - zh
  - research
  - concept
  - 研究概念
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-27T13:43:31.315Z'
content_hash: 'sha256:06cb2561a2a364259235ebf980e577870559045ed1b2ab1d1371aa806cabb3bc'
reviewed_at: '2026-12-27T13:46:48.511Z'
review_due: '2027-06-25'
name: 样本选择偏差
language: zh
summary: 有些类别比其他类别更容易入选，训练集或评测集就可能无法代表模型实际面对的人群。
occupation: 研究概念
research_parent: Data_Selection_zh
show_summary: false
translation_of: Sample_Selection_Bias
---
如果样本入选的机会与它所属的类别或具备的特征有关，选出的数据就可能偏离目标总体。这种偏离称为**样本选择偏差**。例如，本地筛选器偏好熟悉的图像时，扩大筛选规模也未必能补回被排除的类别。

## 样本代表性

筛选后留下的样本即使逐条看都很合理，也可能缺少一整个类别。在[[Synthetic_Data_and_Model_Collapse|合成数据]]训练中，这种遗漏会影响下一代模型能接触到的样本范围。

## 合成数据的反复筛选

[[Xinbao_Qiao|乔鑫宝]]等人在 ICML 2026 的[[When_Sample_Selection_Bias_Precipitates_Model_Collapse|样本选择偏差与模型坍缩研究]]中考察了真实参考数据有限的筛选器。罕见样本一旦反复被剔除，后续模型生成这类样本的机会就会进一步减少。[[AI_and_Networks|网络]]中其他站点的观测可以补充本地参考数据。

## 参见

- [[Data_Selection|数据选择]]
- [[Model_Collapse|模型坍缩]]
