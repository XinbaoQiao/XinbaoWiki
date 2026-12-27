---
type: 研究专题
title: 分布式学习
description: 设备通过服务器或直接与邻居交换更新，共同训练模型。通信方式决定各台设备能用上哪些信息。
tags:
  - zh
  - research
  - topic
  - 研究专题
timestamp: '2026-05-06T06:22:22+08:00'
modified: '2026-12-27T14:25:16.632Z'
content_hash: 'sha256:3bdaeba4ea4a386da3798779168c808a3390e0e746f7a4b45183043246f990ec'
reviewed_at: '2026-12-27T14:25:37.748Z'
review_due: '2027-06-25'
language: zh
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-27T14:25:37.748Z'
  reviewDue: '2027-06-25'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Distributed_Learning_zh'
  chunking: markdown-heading-v1
source_ids:
  - src-ea6243f5808c707b
source_path: wiki/Distributed_Learning_zh.md
---
**分布式学习**由多台设备或多家机构共同训练模型。医院可以根据本地病历计算并提交模型更新，计算集群可以把一项训练任务分给多台机器。两种情形下，各方都需要利用其他参与者掌握的信息。

## 网络拓扑与更新协调

一种常见的联邦学习方案由服务器收集各方的更新，汇总后再发回各个节点。[^fed] 在去中心化网络中，设备只与邻居通信。远处节点的一次更新，可能要经过好几轮交换才能传来。

## 节点间的一致性

各方最终使用同一个模型时，关键在于这个模型的表现。如果每台设备都要根据自己的估计做决定，网络平均值再准确，也可能掩盖个别设备的较大误差。两种用途对通信频率和每次交换的信息量有不同的要求。

## 代表性研究

[乔鑫宝](./Qiao_Xinbao_zh.md)与合作者提出 ITG 算法，通过局部最优传输和邻居平均求解[分布式 Wasserstein 重心](./Distributed_Wasserstein_Barycenter_zh.md)。研究区分了全网平均估计的质量与节点之间的一致性。对于依赖本地估计的[协作评估](./Collaborative_Evaluation_zh.md)，节点间的分歧会直接影响各方采用的评估标准。

| 论文 | 会议 |
| --- | --- |
| [Decentralized Free-Support Wasserstein Barycenter](./Decentralized_Free_Support_Wasserstein_Barycenter_zh.md) | [ICLR 2027](https://iclr.cc/Conferences/2027)，2027年4月26日至30日，美国加州旧金山。 |

## 参见

- [数据孤岛](./Data_Silos_zh.md)

[^fed]: McMahan 等人的 “Communication-Efficient Learning of Deep Networks from Decentralized Data”（AISTATS 2017）是联邦学习与通信高效去中心化优化的标准参考之一。
