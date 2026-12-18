---
type: 研究专题
title: AI 与网络
description: 网络连接方式和通信成本如何影响各方利用彼此的数据开展学习与评估。
tags:
  - zh
  - research
  - topic
  - 研究专题
  - ai-and-networks
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-18T13:24:35.178Z'
content_hash: 'sha256:04640878f53271b6d54d97e9ff364f338a4c4da1f490ba3c973d752e8eeb481b'
reviewed_at: '2026-12-18T13:25:32.239Z'
review_due: '2027-06-16'
language: zh
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-18T13:25:32.239Z'
  reviewDue: '2027-06-16'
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
**AI 与网络** 是 [乔鑫宝](./Qiao_Xinbao_zh.md) 当前的主要研究方向。这里的“网络”并不只指通信网络本身，也包括数据所在位置、信息如何流动、哪些机构可以评估模型，以及学习系统在通信、隐私和数据孤岛约束下如何保持可靠。[^sources]

## 引言

AI 与网络研究关注学习过程如何被数据分布、通信成本、边缘设备、去中心化协作和跨机构评估所塑造。相关问题包括 AI for Networks、Networks for AI、分布式计算、去中心化学习中的数据剪枝、低资源或数据孤岛中的协作评估，以及合成数据在有限访问条件下的验证。

## 研究背景

乔鑫宝的本科通信工程背景、硕士阶段的数据中心机器学习工作与博士阶段的信息工程研究相互衔接。若模型性能受数据位置和信息流动方式影响，那么算法设计就不能只看中心化训练精度，也要同时考虑通信延迟、局部偏差、隐私和部署代价。相关问题包括 [分布式学习](./Distributed_Learning_zh.md)、[数据孤岛](./Data_Silos_zh.md)、[协作评估](./Collaborative_Evaluation_zh.md)、[分布式 Wasserstein barycenter](./Distributed_Wasserstein_Barycenter_zh.md) 和去中心化训练的数据剪枝。

## 当前博士阶段关注点

在 CUHK 博士阶段，乔鑫宝近期在该方向下关注[数据中心 ML](./Data_Centric_Machine_Learning_zh.md)、AI for Networks 和 Networks for AI。重点是通信、网络基础设施和去中心化访问如何影响学习系统的数据与评估，而不只关注中心化训练中的统计目标。

## 论文

| 论文 | 会议/状态 |
| --- | --- |
| [样本选择偏差何以促成模型坍缩](./When_Sample_Selection_Bias_Precipitates_Model_Collapse_zh.md) | ICML 2026，2026年7月6日至11日，首尔。 |
| [Decentralized Free-Support Wasserstein Barycenter](./Decentralized_Free_Support_Wasserstein_Barycenter_zh.md) | [ICLR 2027](https://iclr.cc/Conferences/2027)，2027年4月26日至30日，旧金山。 |

## 与乔鑫宝工作的关系

在[ICML 2026 的研究](./When_Sample_Selection_Bias_Precipitates_Model_Collapse_zh.md)中，本地验证器可能误删自己很少见到的有效样本。利用多方数据构建参考分布，可以扩大验证器的比较范围。ICLR 2027 的工作进一步研究只有相邻节点能够通信时，如何共同计算这样的参考分布。两项研究都关注通信成本如何影响判断所能依据的信息。

## 参见

- [分布式学习](./Distributed_Learning_zh.md)
- [数据孤岛](./Data_Silos_zh.md)
- [协作评估](./Collaborative_Evaluation_zh.md)
- [分布式 Wasserstein barycenter](./Distributed_Wasserstein_Barycenter_zh.md)
- [数据中心 ML](./Data_Centric_Machine_Learning_zh.md)
- [香港中文大学](./The_Chinese_University_of_Hong_Kong_zh.md)

[^sources]: 该专题名称与 CUHK IE 的[官方系所介绍](https://www.ie.cuhk.edu.hk/about-the-department/)相一致：信息工程同时处理信息的生成、传输、存储、处理与应用；ICML 2026 的会议时间来自[官方会议页面](https://icml.cc/Conferences/2026)。
