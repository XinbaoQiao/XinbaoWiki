---
type: 研究概念
title: 协作评估
description: 各方仅掌握部分数据时，如何共同判断生成样本是否可信。
tags:
  - zh
  - research
  - concept
  - 研究概念
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-26T12:02:04.220Z'
content_hash: 'sha256:e3f7b58aa1d2df7b0a114159e3b09e1c7e793b30d0479d0b142beda5f8f1b1ec'
reviewed_at: '2026-12-26T12:02:47.133Z'
review_due: '2027-06-24'
name: 协作评估
language: zh
summary: 各方仅掌握部分数据时，如何共同判断生成样本是否可信。
occupation: 研究概念
image: /topics/collaborative-evaluation.webp?v=63fa3f52f42a
image_alt: 放大镜中的黄色条纹鱼只出现在两张观察记录中的一张。
image_caption: 一种鱼没有出现在本地记录里，另一处的观察者却可能经常见到。
research_parent: AI_and_Networks_zh
show_summary: false
translation_of: Collaborative_Evaluation
---
**协作评估**把多个参与方掌握的证据结合起来，判断模型表现或样本质量。当各方接触的人群或环境差异很大时，一处的经验很难代表全局。

## 一张陌生的鱼类照片

假设一个筛选器只看过某片海岸拍摄的照片。一种鱼在当地很少出现，在其他海域却很常见。筛选器给出低分，可能是因为图片失真，也可能只是因为它很少见到这种鱼。

## 多个地点的证据如何改变判断

乔鑫宝等人在[[When_Sample_Selection_Bias_Precipitates_Model_Collapse|合成数据递归训练]]中研究了这一差别。筛选器一旦丢掉少见的样本，下一代生成模型就更难学到这类特征，偏差可能逐轮扩大。研究者用多方共同估计的[[Distributed_Wasserstein_Barycenter|参考分布]]来判断样本是否合理。这个参照能覆盖哪些情况，仍取决于参与方各自掌握的数据。

## 参见

- [[When_Sample_Selection_Bias_Precipitates_Model_Collapse|样本选择偏差何以促成模型坍缩]]
- [[Data_Silos|数据孤岛]]
- [[Wasserstein_Geometry|Wasserstein 几何]]
- [[Synthetic_Data_and_Model_Collapse|合成数据]]
