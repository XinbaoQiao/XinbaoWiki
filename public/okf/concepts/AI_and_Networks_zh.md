---
type: 研究专题
title: AI 与网络
description: 网络条件如何影响训练与评估，模型预测又如何帮助网络分配资源。
tags:
  - zh
  - research
  - topic
  - 研究专题
  - ai-and-networks
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-26T12:06:57.885Z'
content_hash: 'sha256:96d6693a12326fd548ca09a9c3f9ec00d4ad5d8d437fa8a5112a6b539602f06a'
reviewed_at: '2026-12-26T12:07:08.287Z'
review_due: '2027-06-24'
language: zh
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-26T12:07:08.287Z'
  reviewDue: '2027-06-24'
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
**AI 与网络**研究学习和通信之间的双向关系。网络可以借助模型预测流量，按需分配带宽。反过来，带宽也会限制参与训练的设备能多频繁地交换信息。[^sources]

## 用 AI 优化网络（AI for Networks）

网络需要在未来需求尚不确定时分配资源。对流量或信道质量的预测可以帮助调度。评价这类预测时，还要看它怎样改变资源分配，以及预测出错的代价。

## 用网络支持 AI（Networks for AI）

[乔鑫宝](./Qiao_Xinbao_zh.md)在[香港中文大学](./The_Chinese_University_of_Hong_Kong_zh.md)的博士研究关注这样一类场景：通信机会有限，每个参与方掌握的观测又各不相同。

1. **[分布式学习](./Distributed_Learning_zh.md)** 每次通信都要消耗时间或能量，设备应该把哪些更新发给邻居？
2. **[协作评估](./Collaborative_Evaluation_zh.md)** 某条记录在本地很少见，在别处却很常见。各方怎样判断它是否有效？
3. **[共同参考分布](./Distributed_Wasserstein_Barycenter_zh.md)** 原始观测保留在各自手中时，怎样共同选出一组能代表各地数据的点？

## 多一次通信有什么用

在[自由支撑重心研究](./Decentralized_Free_Support_Wasserstein_Barycenter_zh.md)中，各节点估计的平均值已经相当准确时，节点之间仍可能有明显分歧。继续通信往往能缩小这种分歧，对平均值质量的改善却有限。如果每台设备都要根据自己的估计做决定，节点间的差异就很重要。

[合成数据研究](./When_Sample_Selection_Bias_Precipitates_Model_Collapse_zh.md)展示了通信的另一种作用。参考分布覆盖更多情形后，本地验证者可能会留下原本打算丢弃的样本。网络的设计由此影响了[训练数据的选择](./Data_Centric_Machine_Learning_zh.md)。

## 论文

| 论文 | 会议 |
| --- | --- |
| [样本选择偏差何以促成模型坍缩](./When_Sample_Selection_Bias_Precipitates_Model_Collapse_zh.md) | ICML 2026，2026年7月6日至11日，首尔。 |
| [Decentralized Free-Support Wasserstein Barycenter](./Decentralized_Free_Support_Wasserstein_Barycenter_zh.md) | [ICLR 2027](https://iclr.cc/Conferences/2027)，2027年4月26日至30日，旧金山。 |

## 参见

- [数据孤岛](./Data_Silos_zh.md)
- [Wasserstein 几何](./Wasserstein_Geometry_zh.md)
- [研究项目](./Projects_zh.md)

[^sources]: 该专题名称与 CUHK IE 的[官方系所介绍](https://www.ie.cuhk.edu.hk/about-the-department/)相一致：信息工程同时处理信息的生成、传输、存储、处理与应用；ICML 2026 的会议时间来自[官方会议页面](https://icml.cc/Conferences/2026)。
