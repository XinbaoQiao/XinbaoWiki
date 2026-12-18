---
type: 项目概览
title: 项目
description: 研究项目包括跨节点计算共享分布、更新已训练的模型，以及检验同伴意见对语言模型判断的影响。
tags:
  - zh
  - project
  - overview
  - 项目概览
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-18T13:23:24.110Z'
content_hash: 'sha256:3b7b5ba68bd66e4d875249896e73d0999edd8755bee93168efb693c082a94d0c'
reviewed_at: '2026-12-18T13:25:32.242Z'
review_due: '2027-03-18'
language: zh
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-18T13:25:32.242Z'
  reviewDue: '2027-03-18'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Projects_zh'
  chunking: markdown-heading-v1
source_ids:
  - src-9c87e838427e2bfd
source_path: wiki/Projects_zh.md
---
## 研究项目

### AI 与网络

[AI 与网络](./AI_and_Networks_zh.md) 是当前主要研究方向。它包括 AI for Networks、Networks for AI、去中心化学习的数据剪枝、通信感知评估、跨数据孤岛的可靠性，以及基于 Wasserstein 几何的参考分布计算。

### 分布式 Wasserstein barycenter

[分布式 Wasserstein barycenter](./Distributed_Wasserstein_Barycenter_zh.md) 是 AI 与网络方向的研究项目之一。它研究多方如何从局部经验分布计算或近似共享的分布参考，并服务于协作评估、样本打分和合成数据验证。

在 [Decentralized Free-Support Wasserstein Barycenter](./Decentralized_Free_Support_Wasserstein_Barycenter_zh.md)（ICLR 2027）中，各节点先根据本地数据调整代表点的位置，再与邻居交换更新结果并取平均。实验在合成分布、图像和三维点云上比较了可移动支撑点和固定网格。[GitHub](https://github.com/XinbaoQiao/Decentralized-Free-Support-Wasserstein-Barycenter)。

### 机器遗忘

[机器遗忘](./Machine_Unlearning_zh.md) 包括可微模型的近似认证遗忘，以及树集成的精确或高效遗忘。相关工作包括 [无 Hessian 在线认证遗忘](./Hessian_Free_Online_Certified_Unlearning_zh.md)、[超越二元擦除](./Soft_Weighted_Machine_Unlearning_zh.md) 和 [DynFrs](./DynFrs_zh.md)。

### 协作评估

本地验证器可能因为没有见过类似记录而拒绝有效样本。ICML 2026 的研究采用[协作评估](./Collaborative_Evaluation_zh.md)，利用多方数据构建参考分布来判断这类样本的质量，各方的原始记录保留在本地。

### 合成数据

[合成数据](./Synthetic_Data_and_Model_Collapse_zh.md) 追问生成数据何时能够安全替代或增强真实数据，以及递归训练何时放大偏差或侵蚀多样性。当前重点是低资源社区：当真实数据覆盖碎片化时，本地过滤更容易剪掉有效尾部模式。代表性论文是 [样本选择偏差何以促成模型坍缩](./When_Sample_Selection_Bias_Precipitates_Model_Collapse_zh.md)。

### 可信大语言模型系统

[大语言模型可靠性](./LLM_Reliability_zh.md) 研究语言模型是否在缺乏充分证据时推断关联。获 NeurIPS 2026 录用的[《Illusory Pattern Perception Drives Spurious Inference in Large Language Models》](./Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models_zh.md)通过三个心理任务比较大语言模型与人类的错觉模式感知。

[EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems](./EviCon_zh.md)（ICLR 2027）在五个模型上比较三种同伴消息。实验分别让同伴只给出答案、附上可靠证据或附上错误证据，再观察模型在每种情况下如何修改最初的判断。
