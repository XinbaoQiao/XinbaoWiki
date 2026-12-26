---
type: publication
title: Decentralized Free-Support Wasserstein Barycenter
description: ICLR 2027 论文，研究各节点如何通过与邻居通信，共同学习 Wasserstein 重心的支撑点位置。
tags:
  - zh
  - publication
  - paper
  - iclr-2027
  - wasserstein
timestamp: '2026-08-20T00:00:00+09:00'
modified: '2026-12-26T12:02:04.233Z'
content_hash: 'sha256:2be0badfb992cb8f15fa1a287a20a27c05afcd1b0187c009ac56ff607ae4501e'
reviewed_at: '2026-12-26T12:02:47.133Z'
review_due: '2027-03-26'
name: Decentralized Free-Support Wasserstein Barycenter
language: zh
summary: ICLR 2027 论文，研究各节点如何通过与邻居通信，共同学习 Wasserstein 重心的支撑点位置。
occupation: 会议论文
dates: 2027年4月26日至30日
authors:
  - Xinbao Qiao
  - Bokai Hou
  - Peihua Mai
  - Wenqian Li
  - Wenjing Yan
  - Ying-Jun Angela Zhang
venue: ICLR 2027
location: 美国加州旧金山
year: 2027
status: ICLR 2027 已录用
publication_type: 会议论文
links:
  - label: ICLR 2027
    url: 'https://iclr.cc/Conferences/2027'
  - label: OpenReview
    url: 'https://openreview.net/forum?id=F6JfzMBdJT'
  - label: Code
    url: >-
      https://github.com/XinbaoQiao/Decentralized-Free-Support-Wasserstein-Barycenter
paper_highlight:
  tldr: >-
    各节点用本地最优传输计算支撑点的更新，再通过邻居间的 gossip
    通信汇总更新。支撑点可随输入数据的几何结构移动，无需集中汇总原始数据。论文区分了构建有效共享重心与让各节点达成一致所需的通信。
  image: /papers/dwb-iclr-2027/fixed-vs-free-support.webp
  image_alt: 图 1：固定支撑重心在预设网格上优化权重，自由支撑重心则根据数据几何结构学习原子位置。
  width: 1440
  height: 815
  figures:
    - image: /papers/dwb-iclr-2027/it-gossip-algorithm.webp
      image_alt: 算法 1：求解本地最优传输，插值更新支撑点，再通过 gossip 与邻居交换更新。
      width: 1440
      height: 525
    - image: /papers/dwb-iclr-2027/mnist-support-comparison.webp
      image_alt: 图 4：MNIST 数字 2 的迭代快照对比了 784 点和 78 点固定支撑，以及 78 个可移动支撑点。
      width: 1440
      height: 636
    - image: /papers/dwb-iclr-2027/stationarity-gossip-regimes.webp
      image_alt: 图 8：在高斯、MNIST 和点云数据上，对比精确聚合、固定深度 gossip 和递增深度 gossip 的驻点残差。
      width: 1440
      height: 1029
research_parent: Distributed_Wasserstein_Barycenter_zh
translation_of: Decentralized_Free_Support_Wasserstein_Barycenter
---
各方只能看到本地数据时，如何共同确定一个参考分布？论文研究如何移动代表这一分布的支撑点，让它们反映各方数据的几何结构。[^manuscript]

**[[Xinbao_Qiao|乔鑫宝]]**、侯博凯、麦佩华、李文倩、闫文静、张颖珺合著的论文获 ICLR 2027 录用。

## 概览

许多去中心化 Wasserstein 重心算法预先规定一套共同网格，只优化各位置上的质量。共同网格便于节点达成一致，却可能限制几何表达，或需要较大的表示规模。该稿件固定各原子的等量质量，仅连续优化位置，使支撑点能够随分布几何调整。

每个节点根据本地最优传输计划构造重心支撑点的更新目标，再通过邻居 gossip 通信，在 majorization–minimization 框架内聚合与支撑规模相应的更新变量。本地测度和传输计划保留在各自节点；这种数据访问边界本身并不构成形式化隐私保证。

## 关键启示

- **表示方式也是通信设计的一部分。** 紧凑且可移动的支撑点有望保留分布几何，同时减少对稠密共同网格的依赖。
- **重心质量与节点一致性具有不同的时间尺度。** 稿件报告，较浅的 gossip 可以形成质量较好的网络平均重心，后续通信主要改善各节点局部副本的一致性。
- **通信预算会改变理论保证。** 固定通信深度控制节点分歧和平均更新；更强的驻点结论需要额外条件和递增通信。
- **共享几何参考可以服务于平均之外的决策。** 论文将重心用于协作式分布鲁棒优化的名义分布构建。

## 证据与适用边界

稿件在合成测度、图像分布和三维点云上，与代表性固定支撑去中心化算法进行比较，报告了较低的重心目标值、较好的几何保真度，以及所测设置中的显著计算和通信节省；同时评估了协作式分布鲁棒优化应用。

在二次代价和精确本地最优传输计划的分析中，精确聚合给出单调下降与最佳迭代的 Clarke 驻点保证。固定 gossip 深度给出的则是依赖拓扑的节点分歧和网络平均运动界，不能据此推出驻点。满足稿件中的紧支撑和混合假设，并充分递增 gossip 深度使混合误差可求和时，节点分歧趋于零，聚点满足 Clarke 驻点条件。驻点结论不等于全局最优。正则化分析要求熵正则子问题被精确求解，不能直接用于证明有限次 Sinkhorn 迭代的保证。

## 研究定位

该工作连接 [[AI_and_Networks|AI 与网络]]、[[Distributed_Wasserstein_Barycenter|分布式 Wasserstein 重心]]、[[Wasserstein_Geometry|Wasserstein 几何]]与[[Data_Centric_Machine_Learning|以数据为中心的机器学习]]。它把乔鑫宝关于协作分布参考的研究，从使用参考进行评估，延伸到在去中心化访问与通信约束下计算参考本身。

## 发表信息

已获国际学习表征会议（ICLR 2027）录用。[OpenReview](https://openreview.net/forum?id=F6JfzMBdJT)、[GitHub](https://github.com/XinbaoQiao/Decentralized-Free-Support-Wasserstein-Barycenter)。

[^manuscript]: 作者提供的稿件，包括摘要、引言、方法、理论、实验与结论；论文元数据由作者于 2026 年 10 月 7 日提供。
