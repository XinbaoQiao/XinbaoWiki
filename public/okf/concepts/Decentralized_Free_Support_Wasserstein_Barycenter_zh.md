---
type: publication
title: Decentralized Free-Support Wasserstein Barycenter
description: 各节点与邻居交换支撑点位置，让 Wasserstein 重心无需稠密网格也能保留几何细节。
tags:
  - zh
  - publication
  - paper
  - iclr-2027
  - wasserstein
timestamp: '2026-08-20T00:00:00+09:00'
modified: '2026-12-29T08:49:35.626Z'
content_hash: 'sha256:1306babda6a4fccbae4b722f74f9776e784743ffd7e4c9d1f72eb3b934c85a47'
reviewed_at: '2026-12-29T08:50:50.045Z'
review_due: '2027-03-29'
language: zh
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-29T08:50:50.045Z'
  reviewDue: '2027-03-29'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Decentralized_Free_Support_Wasserstein_Barycenter_zh'
  chunking: markdown-heading-v1
source_ids:
  - src-3c6b6ab4b4a87fc0
  - src-4315b09c330f62fd
  - src-9bd352fd2eef9167
  - src-9c87e838427e2bfd
  - src-ea6243f5808c707b
source_path: wiki/Decentralized_Free_Support_Wasserstein_Barycenter_zh.md
---
现有去中心化 Wasserstein 重心算法通常在预设网格上优化概率权重，难以同时兼顾几何精度和通信成本。本文提出 **Interpolation-Then-Gossip（ITG）**，让各节点根据本地最优传输方案更新支撑点位置，再通过邻居通信协调估计。实验中，ITG 相比所测试的固定支撑算法以更低的通信开销取得了更小的运输目标值。[^manuscript]

*作者*　**[乔鑫宝](./Qiao_Xinbao_zh.md)**、侯博凯、麦佩华、李文倩、闫文静、张颖珺。

## 概览

[Wasserstein 重心](./Distributed_Wasserstein_Barycenter_zh.md)用一个分布概括多个分布，目标是让它与各输入分布之间的平均运输成本尽可能低。以手写数字为例，把墨迹移到相邻像素，成本比移到图像另一端低。

固定网格的方法把每个像素的位置定下来，调整各处的墨量。网格越细，站点之间要交换的权重就越多。**自由支撑**方法让每个点携带等量的墨迹，位置可以随笔画移动。

## 方法

ITG 让每个站点先求解本地的最优传输问题，确定各个点应移向哪里。相邻站点再通过几轮通信，对相应点的位置取平均。原始观测和传输方案留在本地。只交换位置本身并不能提供形式化的隐私保证。

## 证据与适用边界

论文图 4 展示了 MNIST 手写数字 2 的实验。经过 5 轮更新，78 个可移动的点就勾勒出了笔画。此时的最优传输目标值比 784 个固定像素经过 5,000 轮更新后的结果低 16.2%。这一比较衡量的是形状的拟合程度，各站点对具体点位仍可能有分歧。

采用平方距离并精确求解各站点的传输问题时，精确平均可使目标值单调不增。每轮只与邻居交换固定次数的信息，可以界定节点间的分歧和全网平均位置的变化幅度。在论文给定的支撑集与网络条件下，若逐轮增加通信次数，使混合误差之和有限，各站点的估计会趋于一致，迭代序列的聚点也满足 Clarke 驻点条件。[^theory]

## 关键启示

- **分布表示与通信成本** 允许代表点移动，可以用较短的消息传递原本需要细网格才能表示的形状细节。
- **估计精度与节点一致性** 全网平均值可能掩盖站点之间的差异。各站点独立使用本地估计时，还需要衡量这种分歧。

## 相关研究

在[AI 与网络](./AI_and_Networks_zh.md)研究中，网络结构决定了各站点交换估计值的速度。另一项关于[协作评估](./Collaborative_Evaluation_zh.md)的工作利用共同的参考分布，判断本地少见的合成样本是否合理。

[^manuscript]: [论文](https://openreview.net/forum?id=F6JfzMBdJT)图 4 和表 10。论文还研究了合成分布、三维点云及协作式分布鲁棒优化。
[^theory]: 精确平均的理论结果给出了最佳迭代点的驻点残差界。满足驻点条件并不意味着达到全局最优。正则化情形的分析假定精确求解熵正则传输子问题，不能直接推广到任意有限次 Sinkhorn 迭代。
