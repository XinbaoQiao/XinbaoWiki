---
type: 项目概览
title: 研究项目
description: 分布式估计、合成数据验证、训练后的模型更新与语言模型决策研究。
tags:
  - zh
  - project
  - overview
  - 项目概览
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-26T13:47:48.083Z'
content_hash: 'sha256:a67910be996a256f6a761ffd2d8a687ab44594e36aad8c3a2e76657271357cb4'
reviewed_at: '2026-12-26T13:47:49.946Z'
review_due: '2027-03-26'
language: zh
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-26T13:47:49.946Z'
  reviewDue: '2027-03-26'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Projects_zh'
  chunking: markdown-heading-v1
source_ids:
  - src-9c87e838427e2bfd
source_path: wiki/Projects_zh.md
---
多收到一条邻居的消息、撤回一条训练记录、听取另一个模型的解释，判断会怎样改变？乔鑫宝与合作者从这些问题出发，研究通信、训练数据和决策依据的作用。

## 通过邻居通信估计 Wasserstein 重心

原始观测留在各地，参与方如何估计一个[共同分布](./Distributed_Wasserstein_Barycenter_zh.md)？每个站点维护一组代表点，与邻居交换点的位置。评估时分别考察网络平均估计的质量，以及各站点的估计彼此相差多远。

- [Decentralized Free-Support Wasserstein Barycenter](./Decentralized_Free_Support_Wasserstein_Barycenter_zh.md) · [GitHub 代码](https://github.com/XinbaoQiao/Decentralized-Free-Support-Wasserstein-Barycenter)

## 逐代验证合成数据

一批[合成样本](./Synthetic_Data_and_Model_Collapse_zh.md)被选入训练集后，筛选的影响可能延续好几代。研究比较仅凭本地记录筛选和[多方协作验证](./Collaborative_Evaluation_zh.md)两种做法，追踪哪些少见但有效的样本得以保留。

- [When Sample Selection Bias Precipitates Model Collapse](./When_Sample_Selection_Bias_Precipitates_Model_Collapse_zh.md)

## 在删除请求到达后更新模型

模型可能在使用期间陆续收到[删除请求](./Machine_Unlearning_zh.md)。前两项工作研究哪些计算必须重做，以及怎样与重新训练的结果比较。第三项工作考察只改变部分样本的影响时，模型的[公平性与鲁棒性](./Fairness_and_Robustness_zh.md)会怎样变化。

- [Hessian-Free Online Certified Unlearning](./Hessian_Free_Online_Certified_Unlearning_zh.md)
- [DynFrs: An Efficient Framework for Machine Unlearning in Random Forest](./DynFrs_zh.md)
- [Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness](./Soft_Weighted_Machine_Unlearning_zh.md)

## 用噪声和同伴建议检验语言模型

两项[语言模型可靠性](./LLM_Reliability_zh.md)研究分别考察不同的错误来源。一项检验模型是否从随机观测中看出规律。另一项改变同伴建议的证据质量，分别统计模型纠正了多少错误，又放弃了多少原本正确的答案。

- [Illusory Pattern Perception Drives Spurious Inference in Large Language Models](./Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models_zh.md)
- [EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems](./EviCon_zh.md)

[研究方向](./Research_zh.md) · [论文与资源](./Publications_zh.md)
