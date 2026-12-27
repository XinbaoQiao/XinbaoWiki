---
type: 研究方向
title: AI 与网络
description: AI 与网络研究机器学习在网络优化中的应用，以及网络如何支持分布式训练和推理。
tags:
  - zh
  - research
  - ai-and-networks
  - area
  - 研究方向
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-27T14:25:16.613Z'
content_hash: 'sha256:95e7cbd178251c3eae8b110833c4c98516a6de3fa3c9e71091fcb6923fa53f70'
reviewed_at: '2026-12-27T14:25:37.748Z'
review_due: '2027-06-25'
name: AI 与网络
language: zh
summary: AI 与网络研究机器学习在网络优化中的应用，以及网络如何支持分布式训练和推理。
occupation: 研究方向
image: /topics/ai-and-networks.webp?v=58ebd4a2992f
image_alt: 三部手机的屏幕分别显示圆点、三角形和方块，箭头将三部手机连成一圈。
image_caption: 设备间交换更新（金色菱形），训练数据留在各自的设备上。
research_parent: Research_zh
short_title: AI 与网络
show_summary: false
translation_of: AI_and_Networks
---
[[Xinbao_Qiao|乔鑫宝]]在**AI 与网络**方向研究两类决策。网络运营者需要在流量到来之前分配资源，参与分布式学习的设备则需要决定何时通信、与谁通信、交换哪些信息。[^sources]

## 用 AI 优化网络（AI for Networks）

一条链路即将拥塞时，运营者可以把部分流量分到另一条路径。改道也有代价，绕行可能增加时延。因此，即使两种预测方法的平均误差相同，错过一次高峰和误报一次高峰对用户的影响也可能很不一样。

## 用网络支撑 AI（Networks for AI）

在[[Distributed_Learning|分布式学习]]中，每台设备只能直接使用自己的记录和收到的消息。[[Xinbao_Qiao|乔鑫宝]]在[[The_Chinese_University_of_Hong_Kong|香港中文大学]]研究去中心化学习、数据剪枝和协作评估，关注设备在有限的通信次数内能从其他站点获得多少有用信息。

在[[Distributed_Wasserstein_Barycenter|分布式 Wasserstein 重心]]估计中，目标是用一个分布概括多个站点的数据。ITG 算法交替执行本地最优传输和邻居平均，直接优化重心的支撑点位置，原始记录保留在各站点。

### 通信、节点一致性与数据覆盖

在自由支撑重心研究中，各节点估计的平均值已经相当准确时，节点之间仍可能有明显分歧。继续通信往往能缩小这种分歧，对平均值质量的改善却有限。如果每台设备都要根据自己的估计做决定，节点间的差异就很重要。

在[[Collaborative_Evaluation|协作评估]]中，通信还会改变[[Data_Centric_Machine_Learning|训练样本的选择]]。一个站点可能把当地少见的样本当作生成错误。得知这种样本在其他站点很常见后，筛选器就有理由保留它。

## 论文

| 论文 | 会议 |
| --- | --- |
| [[Decentralized_Free_Support_Wasserstein_Barycenter|Decentralized Free-Support Wasserstein Barycenter]] | [ICLR 2027](https://iclr.cc/Conferences/2027)，2027年4月26日至30日，美国加州旧金山。 |
| [[When_Sample_Selection_Bias_Precipitates_Model_Collapse|When Sample Selection Bias Precipitates Model Collapse]] | [ICML 2026](https://icml.cc/Conferences/2026)，2026年7月6日至11日，韩国首尔。 |

## 参见

- [[Data_Silos|数据孤岛]]
- [[Wasserstein_Geometry|Wasserstein 几何]]

[^sources]: [香港中文大学信息工程系简介](https://www.ie.cuhk.edu.hk/about-the-department/) · [ICML 2026 会议日程](https://icml.cc/Conferences/2026)。
