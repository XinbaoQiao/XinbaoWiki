---
type: 研究概念
title: 数据选择
description: 可靠性约束下的训练与评估数据选择。
tags:
  - zh
  - research
  - concept
  - 研究概念
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-26T12:02:04.227Z'
content_hash: 'sha256:bb23187e57fb6f6fee6eb3d29105c7a5e4b68b9015ca4db177ab0f66fbca27da'
reviewed_at: '2026-12-26T12:02:47.133Z'
review_due: '2027-06-24'
name: 数据选择
language: zh
summary: 可靠性约束下的训练与评估数据选择。
occupation: 研究概念
image: /topics/data-selection.webp?v=303cb53fb877
image_alt: 一只手从圆形和三角形中挑出一枚金色菱形。
image_caption: 许多相似样本也未必能提供一条少见样本所包含的信息。
research_parent: Data_Centric_Machine_Learning_zh
short_title: 数据选择
show_summary: false
translation_of: Data_Selection
---
**数据选择**决定模型在训练时看到哪些样本。与之相关的另一个选择是给每个样本多大权重。去掉一个重复样本和删掉某类罕见事件的唯一记录，都会让数据集缩小一条，后果却截然不同。

## 哪些样本能通过筛选？

偏爱熟悉样本的筛选器可能让一批数据看起来质量更高，同时缩小它所覆盖的范围。乔鑫宝等人研究了[[When_Sample_Selection_Bias_Precipitates_Model_Collapse|局部选择偏差]]如何在多轮合成数据训练中累积。某类事件在训练集中出现得越少，下一代模型再现它的机会也可能越少。

## 降低一条记录的权重

模型训练完成后，问题变成了另一种形式。降低某条记录的权重，会让预测改变多少？[[Influence_Functions|影响函数]]可以估计这种变化。乔鑫宝等人在[[Soft_Weighted_Machine_Unlearning|软加权机器遗忘]]中研究了如何局部调整权重来改善公平性或鲁棒性。仅仅降低权重并不能证明一条记录已被删除。

## 参见

- [[Sample_Selection_Bias|样本选择偏差]]
- [[Data_Centric_Machine_Learning|以数据为中心的机器学习]]
- [[Distributed_Learning|分布式学习]]
- [[Synthetic_Data|合成数据（概念）]]
