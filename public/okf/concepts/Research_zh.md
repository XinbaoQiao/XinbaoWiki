---
type: 研究概览
title: 研究
description: 乔鑫宝在数据中心机器学习、AI 与网络及可信 AI 领域的研究。
tags:
  - zh
  - research
  - overview
  - 研究概览
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-18T03:54:15.095Z'
content_hash: 'sha256:4867f7d1869d76e2d25fdb873f463adb722511970b281ca40939e936e7bc7338'
reviewed_at: '2026-12-18T03:54:30.340Z'
review_due: '2027-03-18'
language: zh
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-18T03:54:30.340Z'
  reviewDue: '2027-03-18'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Research_zh'
  chunking: markdown-heading-v1
source_ids: []
source_path: wiki/Research_zh.md
---
乔鑫宝当前的研究重心是[数据中心 ML](./Data_Centric_Machine_Learning_zh.md)和 [AI 与网络](./AI_and_Networks_zh.md)，包括 AI for Networks 与 Networks for AI。

## 研究主线

乔鑫宝主要围绕 AI 模型中数据的全生命周期管理开展研究，关注数据从获取、使用到删除过程中的理论方法与实际问题。相关工作致力于提升 AI 模型在异质、计算和通信受限环境下的可靠性、可解释性与可控性。

1. 在数据获取方面，研究合成数据生成及其质量、隐私与泛化影响；
2. 在数据使用方面，关注分布式/联邦学习、AI for Networks 与 Networks for AI 等场景下的数据建模、协同优化与系统设计；
3. 在数据删除方面，研究机器遗忘与数据影响评估，探索如何在保护隐私和满足删除需求的同时维持模型性能。

## AI 与网络

[AI 与网络](./AI_and_Networks_zh.md) 覆盖 AI 与网络通信系统的交叉：AI for Networks、Networks for AI、去中心化学习、数据剪枝和协作评估。在当前 CUHK 博士阶段，这条主线与[数据中心 ML](./Data_Centric_Machine_Learning_zh.md)相结合，并包括[Wasserstein barycenter 的分布式计算](./Distributed_Wasserstein_Barycenter_zh.md)等工具，即在不默认汇总原始数据的前提下，把多方局部分布组合成共享的分布参考。

获 ICLR 2027 录用的 [Decentralized Free-Support Wasserstein Barycenter](./Decentralized_Free_Support_Wasserstein_Barycenter_zh.md) 从各节点的本地数据中学习可移动的支撑点，并区分构建高质量共享重心所需的通信与让各节点达成一致所需的通信。

## 机器遗忘

[机器遗忘](./Machine_Unlearning_zh.md) 研究删除请求后的认证数据删除和低成本更新机制。相关工作包括 [无 Hessian 在线认证遗忘](./Hessian_Free_Online_Certified_Unlearning_zh.md)、[超越二元擦除](./Soft_Weighted_Machine_Unlearning_zh.md)、[DynFrs](./DynFrs_zh.md)、[影响函数](./Influence_Functions_zh.md) 和 [认证数据删除](./Certified_Data_Removal_zh.md)。

## 合成数据

[合成数据](./Synthetic_Data_and_Model_Collapse_zh.md) 研究递归合成数据训练、[数据选择](./Data_Selection_zh.md)、[样本选择偏差](./Sample_Selection_Bias_zh.md)、[模型坍缩](./Model_Collapse_zh.md)，以及低资源 [数据孤岛](./Data_Silos_zh.md) 中的协作缓解。代表性论文是 [样本选择偏差何以促成模型坍缩](./When_Sample_Selection_Bias_Precipitates_Model_Collapse_zh.md)，研究有限且分散的真实数据如何使本地筛选放大模型坍缩风险。

## 大语言模型可靠性

[大语言模型可靠性](./LLM_Reliability_zh.md) 研究模型回答能否获得充分证据支持。获 NeurIPS 2026 录用的[《Illusory Pattern Perception Drives Spurious Inference in Large Language Models》](./Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models_zh.md)通过三个心理任务比较大语言模型与人类的错觉模式感知。

获 ICLR 2027 录用的 [EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems](./EviCon_zh.md) 研究其他智能体提供的证据何时能帮助语言模型作出正确判断，何时反而会误导它们。

## 数据中心 ML 与可信 AI

[数据中心 ML](./Data_Centric_Machine_Learning_zh.md) 覆盖数据选择、估值、过滤和评估。[可信 AI](./Trustworthy_AI_zh.md) 连接机器遗忘、公平性、鲁棒性、隐私、安全、可解释性和可靠性。

## 几何与分布式学习

[Wasserstein 几何](./Wasserstein_Geometry_zh.md)、[分布式 Wasserstein barycenter](./Distributed_Wasserstein_Barycenter_zh.md) 与 [分布式学习](./Distributed_Learning_zh.md) 为协作评估、最优传输代理、去中心化数据访问，以及网络化 AI 系统中的分布参考提供工具。
