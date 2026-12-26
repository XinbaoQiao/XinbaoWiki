---
type: 研究概念
title: 数据孤岛
description: 数据共享受限时的跨机构学习与评估。
tags:
  - zh
  - research
  - concept
  - 研究概念
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-26T16:36:32.667Z'
content_hash: 'sha256:a0487a8157c6bd90c8ce565a1641edb5f431d972ac265d081c7c009f80226bc4'
reviewed_at: '2026-12-26T16:39:03.885Z'
review_due: '2027-06-24'
name: 数据孤岛
language: zh
summary: 数据共享受限时的跨机构学习与评估。
occupation: 研究概念
research_parent: Distributed_Learning_zh
show_summary: false
translation_of: Data_Silos
---
**数据孤岛** 是组织、法律、技术或地理隔离造成的状态，使所有训练数据无法被汇集到一个地方。各机构、设备或客户端只持有目标分布的局部视角。

## 局部数据覆盖

一家机构很少遇到的情形，在另一家机构可能很常见。本地样本越少，这类情形越容易被遗漏。在[[AI_and_Networks|网络协作学习]]中，各方可以通过交换摘要比较数据的覆盖范围，同时在本地保留原始记录。

## 本地筛选中的选择偏差

在[[When_Sample_Selection_Bias_Precipitates_Model_Collapse|样本选择偏差与模型坍缩研究]]中，各方只能用有限的本地记录核验生成样本。如果某类有效样本反复遭到剔除，后续模型就很少有机会接触这类数据。

## 参见

- [[Distributed_Learning|分布式学习]]
- [[Collaborative_Evaluation|协作评估]]
