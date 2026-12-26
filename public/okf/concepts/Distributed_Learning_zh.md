---
type: 研究专题
title: 分布式学习
description: 数据和计算分散在各处时，设备之间的通信如何影响各自学到的结果。
tags:
  - zh
  - research
  - topic
  - 研究专题
timestamp: '2026-05-06T06:22:22+08:00'
modified: '2026-12-26T13:35:38.594Z'
content_hash: 'sha256:fe84bc5fc1d258fa86143971587148c1b8c29700835915787224f2b1ffdf83c4'
reviewed_at: '2026-12-26T13:35:40.367Z'
review_due: '2027-06-24'
language: zh
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-26T13:35:40.367Z'
  reviewDue: '2027-06-24'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Distributed_Learning_zh'
  chunking: markdown-heading-v1
source_ids: []
source_path: wiki/Distributed_Learning_zh.md
---
**分布式学习**由多台设备或多家机构共同训练模型。医院可以根据本地病历计算并提交模型更新，计算集群可以把一项训练任务分给多台机器。两种情形下，各方都需要利用其他参与者掌握的信息。

## 谁来汇总更新？

一种常见的联邦学习方案由服务器收集各方的更新，汇总后再发回各个节点。[^fed] 在去中心化网络中，设备只与邻居通信。远处节点的一次更新，可能要经过好几轮交换才能传来。

## 哪些结果需要一致？

各方最终使用同一个模型时，关键在于这个模型的表现。如果每台设备都要根据自己的估计做决定，网络平均值再准确，也可能掩盖个别设备的较大误差。两种用途对通信频率和每次交换的信息量有不同的要求。

## 代表性研究

在[去中心化重心计算](./Decentralized_Free_Support_Wasserstein_Barycenter_zh.md)研究中，乔鑫宝等人考察了相邻设备如何估计[共同的参考分布](./Distributed_Wasserstein_Barycenter_zh.md)。研究分别衡量了平均估计的质量和设备间的分歧。各方用自己的估计参与[协作评估](./Collaborative_Evaluation_zh.md)时，后一项尤其重要。

## 参见

- [AI 与网络](./AI_and_Networks_zh.md)
- [数据选择](./Data_Selection_zh.md)
- [数据孤岛](./Data_Silos_zh.md)

[^fed]: McMahan 等人的 “Communication-Efficient Learning of Deep Networks from Decentralized Data”（AISTATS 2017）是联邦学习与通信高效去中心化优化的标准参考之一。
