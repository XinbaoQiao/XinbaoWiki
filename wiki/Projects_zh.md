---
type: 项目概览
title: 项目
description: AI 与网络、机器遗忘、合成数据及语言模型可靠性研究项目。
tags:
  - zh
  - project
  - overview
  - 项目概览
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-18T03:54:15.089Z'
content_hash: 'sha256:3283d3c50e866ee7f75f4b6bb56fd763766e613f9ec811886e16b0731ae33c44'
reviewed_at: '2026-12-18T03:54:30.340Z'
review_due: '2027-03-18'
name: 项目
language: zh
summary: AI 与网络、机器遗忘、合成数据及语言模型可靠性研究项目。
occupation: 项目概览
translation_of: Projects
---
## 研究项目

### AI 与网络

[[AI_and_Networks|AI 与网络]] 是当前主要研究方向。它包括 AI for Networks、Networks for AI、去中心化学习的数据剪枝、通信感知评估、跨数据孤岛的可靠性，以及基于 Wasserstein 几何的参考分布计算。

### 分布式 Wasserstein barycenter

[[Distributed_Wasserstein_Barycenter|分布式 Wasserstein barycenter]] 是 AI 与网络方向的研究项目之一。它研究多方如何从局部经验分布计算或近似共享的分布参考，并服务于协作评估、样本打分和合成数据验证。

获 ICLR 2027 录用的 [[Decentralized_Free_Support_Wasserstein_Barycenter|Decentralized Free-Support Wasserstein Barycenter]] 从各节点的本地数据中学习可移动的支撑点，并区分构建高质量共享重心所需的通信与让各节点达成一致所需的通信。

### 机器遗忘

[[Machine_Unlearning|机器遗忘]] 包括可微模型的近似认证遗忘，以及树集成的精确或高效遗忘。相关工作包括 [[Hessian_Free_Online_Certified_Unlearning|无 Hessian 在线认证遗忘]]、[[Soft_Weighted_Machine_Unlearning|超越二元擦除]] 和 [[DynFrs|DynFrs]]。

### 协作评估

[[Collaborative_Evaluation|协作评估]] 研究不交换原始数据的验证。它在 ICML 2026 模型坍缩工作中用于以多方 Wasserstein 几何代理替代单一低资源、有偏验证器。

### 合成数据

[[Synthetic_Data_and_Model_Collapse|合成数据]] 追问生成数据何时能够安全替代或增强真实数据，以及递归训练何时放大偏差或侵蚀多样性。当前重点是低资源社区：当真实数据覆盖碎片化时，本地过滤更容易剪掉有效尾部模式。代表性论文是 [[When_Sample_Selection_Bias_Precipitates_Model_Collapse|样本选择偏差何以促成模型坍缩]]。

### 可信大语言模型系统

[[LLM_Reliability|大语言模型可靠性]] 研究语言模型是否在缺乏充分证据时推断关联。获 NeurIPS 2026 录用的[[Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models|《Illusory Pattern Perception Drives Spurious Inference in Large Language Models》]]通过三个心理任务比较大语言模型与人类的错觉模式感知。

获 ICLR 2027 录用的 [[EviCon|EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems]] 研究其他智能体提供的证据何时能帮助语言模型作出正确判断，何时反而会误导它们。
