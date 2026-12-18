---
type: 研究概览
title: 研究
description: 数据分散在不同参与方手中时，如何选择训练样本、共同评估模型并消除特定数据的影响。
tags:
  - zh
  - research
  - overview
  - 研究概览
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-18T13:24:06.836Z'
content_hash: 'sha256:10683910051a2ebe814db633a9e686d72757d428f1359e24494ff3ef8352d7e8'
reviewed_at: '2026-12-18T13:25:32.238Z'
review_due: '2027-03-18'
language: zh
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-18T13:25:32.238Z'
  reviewDue: '2027-03-18'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Research_zh'
  chunking: markdown-heading-v1
source_ids: []
source_path: wiki/Research_zh.md
---
乔鑫宝研究各方只能看到部分数据时，学习系统如何作出可靠判断。一个贯穿[以数据为中心的机器学习](./Data_Centric_Machine_Learning_zh.md)和[AI 与网络](./AI_and_Networks_zh.md)的问题是，各方需要交换哪些信息，才能弥补本地数据的局限。

## 研究主线

同一个样本在不同阶段会带来不同的问题。

1. **数据获取**。验证器如何区分罕见的真实现象与生成错误？
2. **数据使用**。各方分别保管原始数据、通信预算有限时，能从彼此的数据中学到什么？
3. **数据删除**。一方撤回一个样本后，已训练的模型需要更新哪些部分？

## AI 与网络

乔鑫宝在香港中文大学的博士研究涉及去中心化学习、数据剪枝和协作评估。例如，各方可以通过计算[分布式 Wasserstein 重心](./Distributed_Wasserstein_Barycenter_zh.md)，在本地保留原始记录的同时，共同建立一个用于比较样本的参考分布。

[Decentralized Free-Support Wasserstein Barycenter](./Decentralized_Free_Support_Wasserstein_Barycenter_zh.md)（ICLR 2027）区分了两个目标。即使各节点的估计仍有差异，网络平均值也可能已经较好地代表各方数据。论文实验发现，继续通信往往能缩小节点间的差异，而平均估计的质量变化较小。

## 机器遗忘

收到删除请求后，模型需要消除指定样本的影响。[影响函数](./Influence_Functions_zh.md)可以估计样本对模型的作用，[认证数据删除](./Certified_Data_Removal_zh.md)则要求为删除效果提供可验证的保证。乔鑫宝的[机器遗忘](./Machine_Unlearning_zh.md)研究包括[在线认证遗忘](./Hessian_Free_Online_Certified_Unlearning_zh.md)、用于随机森林的 [DynFrs](./DynFrs_zh.md)，以及通过[调整样本权重](./Soft_Weighted_Machine_Unlearning_zh.md)改善公平性与鲁棒性的方法。

## 合成数据

在[数据孤岛](./Data_Silos_zh.md)中，本地验证器很少见到的样本仍可能是有效的。若每一轮[数据筛选](./Data_Selection_zh.md)都排除这些样本，用[合成数据](./Synthetic_Data_and_Model_Collapse_zh.md)训练的模型就可能逐渐失去生成它们的能力。[ICML 2026 的研究](./When_Sample_Selection_Bias_Precipitates_Model_Collapse_zh.md)分析了这种[选择偏差](./Sample_Selection_Bias_zh.md)如何加剧[模型坍缩](./Model_Collapse_zh.md)。

## 大语言模型可靠性

[大语言模型可靠性](./LLM_Reliability_zh.md) 研究模型回答能否获得充分证据支持。获 NeurIPS 2026 录用的[《Illusory Pattern Perception Drives Spurious Inference in Large Language Models》](./Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models_zh.md)通过三个心理任务比较大语言模型与人类的错觉模式感知。

[EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems](./EviCon_zh.md)（ICLR 2027）进一步考察同伴意见的影响。愿意接受正确建议的模型，也可能跟随同伴犯错。分别统计这两类改答，可以看出单一的一致率掩盖了哪些得失。

## 数据中心 ML 与可信 AI

[数据中心 ML](./Data_Centric_Machine_Learning_zh.md) 覆盖数据选择、估值、过滤和评估。[可信 AI](./Trustworthy_AI_zh.md) 连接机器遗忘、公平性、鲁棒性、隐私、安全、可解释性和可靠性。

## 几何与分布式学习

[Wasserstein 几何](./Wasserstein_Geometry_zh.md)、[分布式 Wasserstein barycenter](./Distributed_Wasserstein_Barycenter_zh.md) 与 [分布式学习](./Distributed_Learning_zh.md) 为协作评估、最优传输代理、去中心化数据访问，以及网络化 AI 系统中的分布参考提供工具。
