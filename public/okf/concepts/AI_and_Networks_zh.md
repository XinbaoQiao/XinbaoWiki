---
type: 研究方向
title: AI 与网络
description: 利用学习与优化方法调度网络资源，利用网络设计支撑分布式学习与推理。
tags:
  - zh
  - research
  - ai-and-networks
  - area
  - 研究方向
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-27T11:36:31.674Z'
content_hash: 'sha256:260a275a0c467d5e50c013f98677ee68fa92ace3909ebc4b851b1a9fb153dd51'
reviewed_at: '2026-12-27T11:37:02.924Z'
review_due: '2027-06-25'
language: zh
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-27T11:37:02.924Z'
  reviewDue: '2027-06-25'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:AI_and_Networks_zh'
  chunking: markdown-heading-v1
source_ids:
  - src-5ffca2a581311c27
  - src-766234e11681dad2
  - src-ea6243f5808c707b
source_path: wiki/AI_and_Networks_zh.md
---
[乔鑫宝](./Qiao_Xinbao_zh.md)在**AI 与网络**方向研究学习算法与通信网络的相互作用。学习算法可以帮助网络根据需求变化分配资源。网络的设计也影响各台设备如何在数据和算力不同的条件下协同训练模型、完成推理。[^sources]

## 用 AI 优化网络（AI for Networks）

网络需要在未来需求尚不确定时分配资源。对流量或信道质量的预测可以帮助调度。评价这类预测时，还要看它怎样改变资源分配，以及预测出错的代价。

## 用网络支撑 AI（Networks for AI）

[乔鑫宝](./Qiao_Xinbao_zh.md)在[香港中文大学](./The_Chinese_University_of_Hong_Kong_zh.md)的博士研究涉及去中心化学习、数据剪枝和协作评估。在[分布式学习](./Distributed_Learning_zh.md)中，数据的位置、网络拓扑和消息传递方式共同决定了各节点能利用的信息。设计学习系统时，需要同时考虑模型表现、通信开销和部署成本。

例如，各方可以通过计算[分布式 Wasserstein 重心](./Distributed_Wasserstein_Barycenter_zh.md)，在本地保留原始记录的同时，共同建立一个用于比较样本的参考分布。跨机构的[协作评估](./Collaborative_Evaluation_zh.md)则利用不同来源的观测，补充单个站点缺失的证据。

### 通信、节点一致性与数据覆盖

在自由支撑重心研究中，各节点估计的平均值已经相当准确时，节点之间仍可能有明显分歧。继续通信往往能缩小这种分歧，对平均值质量的改善却有限。如果每台设备都要根据自己的估计做决定，节点间的差异就很重要。

合成数据研究展示了通信的另一种作用。参考分布覆盖更多情形后，本地验证者可能会留下原本打算丢弃的样本。网络的设计由此影响了[训练数据的选择](./Data_Centric_Machine_Learning_zh.md)。

## 论文

| 论文 | 会议 |
| --- | --- |
| [Decentralized Free-Support Wasserstein Barycenter](./Decentralized_Free_Support_Wasserstein_Barycenter_zh.md) | [ICLR 2027](https://iclr.cc/Conferences/2027)，2027年4月26日至30日，美国加州旧金山。 |
| [When Sample Selection Bias Precipitates Model Collapse](./When_Sample_Selection_Bias_Precipitates_Model_Collapse_zh.md) | [ICML 2026](https://icml.cc/Conferences/2026)，2026年7月6日至11日，韩国首尔。 |

## 参见

- [数据孤岛](./Data_Silos_zh.md)
- [Wasserstein 几何](./Wasserstein_Geometry_zh.md)

[^sources]: 该专题名称与 CUHK IE 的[官方系所介绍](https://www.ie.cuhk.edu.hk/about-the-department/)相一致：信息工程同时处理信息的生成、传输、存储、处理与应用；ICML 2026 的会议时间来自[官方会议页面](https://icml.cc/Conferences/2026)。
