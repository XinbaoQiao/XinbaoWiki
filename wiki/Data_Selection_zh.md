---
type: 研究专题
title: 数据选择
description: 哪些记录值得保留、每条记录应占多大权重，以及如何发现筛选规则造成的遗漏。
tags:
  - zh
  - research
  - topic
  - 研究专题
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-26T13:35:38.587Z'
content_hash: 'sha256:310d97ea39f04e9dba9d97cee063590163cc6a923ca0fdb91cba3e7320599e52'
reviewed_at: '2026-12-26T13:35:40.365Z'
review_due: '2027-06-24'
name: 数据选择
language: zh
summary: 哪些记录值得保留、每条记录应占多大权重，以及如何发现筛选规则造成的遗漏。
occupation: 研究专题
image: /topics/data-selection.webp?v=303cb53fb877
image_alt: 一只手从圆形和三角形中挑出一枚金色菱形。
image_caption: 许多相似样本也未必能提供一条少见样本所包含的信息。
research_parent: Data_Centric_Machine_Learning_zh
short_title: 样本选择与加权
show_summary: false
translation_of: Data_Selection
---
**数据选择**决定哪些观测进入训练集或评估集，加权则决定每条观测在其中占多大比重。去掉一条重复记录和删去某个罕见事件的唯一记录，都会缩小数据集，后果却大不相同。

## 哪些样本值得保留？

一条异常记录可能标错了，也可能是重要的例外。筛选器偏爱熟悉的样本时，入选记录的平均得分可能上升，某些群体却被整体排除。对照目标人群，检查哪些记录没能入选，有助于发现[[Sample_Selection_Bias|样本选择偏差]]。

## 每条记录应占多大权重？

直接筛选决定样本去留。加权则允许保留一条把握不大的观测，同时减少它对训练结果的影响。[[Influence_Functions|影响函数]]可以估计小幅调整权重会让预测改变多少。评价调整效果时，还要分别查看各群体的误差和模型在独立数据上的表现。

## 代表性研究

乔鑫宝等人研究了[[When_Sample_Selection_Bias_Precipitates_Model_Collapse|反复筛选]]如何缩小生成模型能再现的样本范围。在[[Soft_Weighted_Machine_Unlearning|软加权机器遗忘]]中，他们考察了权重变化对公平性与鲁棒性的影响。仅仅降低权重无法证明一条记录已被删除。

## 参见

- [[Sample_Selection_Bias|样本选择偏差]]
- [[Data_Centric_Machine_Learning|以数据为中心的机器学习]]
- [[Distributed_Learning|分布式学习]]
- [[Synthetic_Data|合成数据（概念）]]
