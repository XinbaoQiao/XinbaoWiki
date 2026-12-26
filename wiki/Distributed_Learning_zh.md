---
type: 研究概念
title: 分布式学习
description: 数据、计算或评估分散于多个参与方的学习方式。
tags:
  - zh
  - research
  - concept
  - 研究概念
timestamp: '2026-05-06T06:22:22+08:00'
modified: '2026-12-26T12:02:04.236Z'
content_hash: 'sha256:e76e1277fb1f9ea97641267af7700778021376ad86167032eb2944ec1fd7e55a'
reviewed_at: '2026-12-26T12:02:47.133Z'
review_due: '2027-06-24'
name: 分布式学习
language: zh
summary: 数据、计算或评估分散于多个参与方的学习方式。
occupation: 研究概念
image: /topics/distributed-learning.webp?v=7c257b8025a1
image_alt: 五座小岛各有一台电脑，虚线上的信封代表节点交换的消息。
image_caption: 在去中心化学习中，每个节点在本地计算，再与邻居交换更新。
research_parent: AI_and_Networks_zh
short_title: 分布式学习
show_summary: false
translation_of: Distributed_Learning
---
**分布式学习**由多台设备或多家机构共同训练模型。例如，一家医院可以在院内用病历更新模型，再把更新结果发送给其他参与方，原始病历留在本地。

## 谁来汇总更新？

一种常见的联邦学习方案由服务器收集各方的更新，汇总后再发回各个节点。[^fed] 在去中心化网络中，节点只与邻居通信。远处节点的信息需要经过多轮交换才能传来。哪些设备可以直接通信、每轮交换多少信息，都会影响训练成本。

## 平均结果好，各节点就能用吗？

在乔鑫宝等人关于[[Decentralized_Free_Support_Wasserstein_Barycenter|去中心化重心计算]]的研究中，每台设备都要估计一组能代表各方数据的点。即使各节点估计的平均值已经很准确，单个节点的估计仍可能相差很大。如果设备要用自己的结果做[[Collaborative_Evaluation|协作评估]]，就需要单独衡量这种分歧。

## 参见

- [[AI_and_Networks|AI 与网络]]
- [[Data_Selection|数据选择]]
- [[Data_Silos|数据孤岛]]

[^fed]: McMahan 等人的 “Communication-Efficient Learning of Deep Networks from Decentralized Data”（AISTATS 2017）是联邦学习与通信高效去中心化优化的标准参考之一。
