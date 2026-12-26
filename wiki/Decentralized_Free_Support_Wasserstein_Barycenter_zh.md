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
modified: '2026-12-26T13:34:25.223Z'
content_hash: 'sha256:ddbcc260a3b43230f2f4e3764679a2ab4d6bb9097d71136b51a550286ffca4cd'
reviewed_at: '2026-12-26T13:35:40.366Z'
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
几家机构都需要一份共同的参考分布，却只能访问自己的数据。研究让相邻节点交换少量代表点的位置。实验中，网络平均估计已经相当准确时，单个节点的估计仍可能相差很远。[^manuscript]

**[[Xinbao_Qiao|乔鑫宝]]**、侯博凯、麦佩华、李文倩、闫文静、张颖珺合著的论文获 ICLR 2027 录用。

## 概览

Wasserstein 重心用一个分布概括多个分布，使它与各输入分布之间的总传输代价尽可能小。许多去中心化算法先划定网格，再为各个位置分配质量。网格太粗会丢失形状细节，太细又会增加每次通信要传递的数值。

在这项研究中，各支撑点的质量相等，位置可以自由移动。每个节点先根据本地最优传输计划计算目标位置，再与邻居交换估计值。这样的邻居通信（gossip）承担了上界最小化（majorization–minimization）算法中的聚合步骤。原始观测和传输计划留在本地，方法本身没有提供形式化的隐私保证。

## 关键启示

- **分布的表示方式决定了消息的大小。** 传递少量可移动的点，就有可能刻画固定网格需要大量格点才能表达的形状。
- **平均值准确，个别节点仍可能偏离目标。** 实验中，平均估计趋于稳定后，增加通信轮数主要让各节点的估计更加接近。
- **何时停止通信会影响理论保证。** 在论文的假设下，每步固定通信轮数可以控制节点分歧。要证明收敛到驻点，还需要更强的通信条件。
- **共同分布可以用于决策。** 作者将重心作为名义分布，考察各方如何据此协作求解分布鲁棒优化问题。

## 证据与适用边界

稿件在合成测度、图像分布和三维点云上，与代表性固定支撑去中心化算法进行比较，报告了较低的重心目标值、较好的几何保真度，以及所测设置中的显著计算和通信节省；同时评估了协作式分布鲁棒优化应用。

在二次代价和精确本地最优传输计划的分析中，精确聚合给出单调下降与最佳迭代的 Clarke 驻点保证。固定 gossip 深度给出的则是依赖拓扑的节点分歧和网络平均运动界，不能据此推出驻点。满足稿件中的紧支撑和混合假设，并充分递增 gossip 深度使混合误差可求和时，节点分歧趋于零，聚点满足 Clarke 驻点条件。驻点结论不等于全局最优。正则化分析要求熵正则子问题被精确求解，不能直接用于证明有限次 Sinkhorn 迭代的保证。

## 研究定位

在 [[AI_and_Networks|AI 与网络]]方向，[[Distributed_Wasserstein_Barycenter|分布式重心计算]]研究各节点需要交换哪些信息才能估计共同分布。[[Wasserstein_Geometry|Wasserstein 几何]]决定怎样选取代表点来刻画各地数据。在[[Data_Centric_Machine_Learning|以数据为中心的机器学习]]中，这一参照可以帮助各方[[Collaborative_Evaluation|共同评估陌生样本]]。

## 发表信息

已获国际学习表征会议（ICLR 2027）录用。[OpenReview](https://openreview.net/forum?id=F6JfzMBdJT)、[GitHub](https://github.com/XinbaoQiao/Decentralized-Free-Support-Wasserstein-Barycenter)。

[^manuscript]: 作者提供的稿件，包括摘要、引言、方法、理论、实验与结论；论文元数据由作者于 2026 年 10 月 7 日提供。
