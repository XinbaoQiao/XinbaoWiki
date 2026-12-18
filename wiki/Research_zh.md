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
name: 研究
language: zh
summary: 乔鑫宝在数据中心机器学习、AI 与网络及可信 AI 领域的研究。
occupation: 研究概览
translation_of: Research
---
乔鑫宝当前的研究重心是[[Data_Centric_Machine_Learning|数据中心 ML]]和 [[AI_and_Networks|AI 与网络]]，包括 AI for Networks 与 Networks for AI。

## 研究主线

乔鑫宝主要围绕 AI 模型中数据的全生命周期管理开展研究，关注数据从获取、使用到删除过程中的理论方法与实际问题。相关工作致力于提升 AI 模型在异质、计算和通信受限环境下的可靠性、可解释性与可控性。

1. 在数据获取方面，研究合成数据生成及其质量、隐私与泛化影响；
2. 在数据使用方面，关注分布式/联邦学习、AI for Networks 与 Networks for AI 等场景下的数据建模、协同优化与系统设计；
3. 在数据删除方面，研究机器遗忘与数据影响评估，探索如何在保护隐私和满足删除需求的同时维持模型性能。

## AI 与网络

[[AI_and_Networks|AI 与网络]] 覆盖 AI 与网络通信系统的交叉：AI for Networks、Networks for AI、去中心化学习、数据剪枝和协作评估。在当前 CUHK 博士阶段，这条主线与[[Data_Centric_Machine_Learning|数据中心 ML]]相结合，并包括[[Distributed_Wasserstein_Barycenter|Wasserstein barycenter 的分布式计算]]等工具，即在不默认汇总原始数据的前提下，把多方局部分布组合成共享的分布参考。

获 ICLR 2027 录用的 [[Decentralized_Free_Support_Wasserstein_Barycenter|Decentralized Free-Support Wasserstein Barycenter]] 从各节点的本地数据中学习可移动的支撑点，并区分构建高质量共享重心所需的通信与让各节点达成一致所需的通信。

## 机器遗忘

[[Machine_Unlearning|机器遗忘]] 研究删除请求后的认证数据删除和低成本更新机制。相关工作包括 [[Hessian_Free_Online_Certified_Unlearning|无 Hessian 在线认证遗忘]]、[[Soft_Weighted_Machine_Unlearning|超越二元擦除]]、[[DynFrs|DynFrs]]、[[Influence_Functions|影响函数]] 和 [[Certified_Data_Removal|认证数据删除]]。

## 合成数据

[[Synthetic_Data_and_Model_Collapse|合成数据]] 研究递归合成数据训练、[[Data_Selection|数据选择]]、[[Sample_Selection_Bias|样本选择偏差]]、[[Model_Collapse|模型坍缩]]，以及低资源 [[Data_Silos|数据孤岛]] 中的协作缓解。代表性论文是 [[When_Sample_Selection_Bias_Precipitates_Model_Collapse|样本选择偏差何以促成模型坍缩]]，研究有限且分散的真实数据如何使本地筛选放大模型坍缩风险。

## 大语言模型可靠性

[[LLM_Reliability|大语言模型可靠性]] 研究模型回答能否获得充分证据支持。获 NeurIPS 2026 录用的[[Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models|《Illusory Pattern Perception Drives Spurious Inference in Large Language Models》]]通过三个心理任务比较大语言模型与人类的错觉模式感知。

获 ICLR 2027 录用的 [[EviCon|EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems]] 研究其他智能体提供的证据何时能帮助语言模型作出正确判断，何时反而会误导它们。

## 数据中心 ML 与可信 AI

[[Data_Centric_Machine_Learning|数据中心 ML]] 覆盖数据选择、估值、过滤和评估。[[Trustworthy_AI|可信 AI]] 连接机器遗忘、公平性、鲁棒性、隐私、安全、可解释性和可靠性。

## 几何与分布式学习

[[Wasserstein_Geometry|Wasserstein 几何]]、[[Distributed_Wasserstein_Barycenter|分布式 Wasserstein barycenter]] 与 [[Distributed_Learning|分布式学习]] 为协作评估、最优传输代理、去中心化数据访问，以及网络化 AI 系统中的分布参考提供工具。
