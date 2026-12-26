---
type: 研究专题
title: 以数据为中心的机器学习
description: 研究样本的生成、选择与删除怎样改变模型学到的内容。
tags:
  - zh
  - research
  - topic
  - 研究专题
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-26T12:06:57.896Z'
content_hash: 'sha256:4b00fced84ff848e2aed5d578d836ed22573bba13cb0b562d50cdf31a3abb59e'
reviewed_at: '2026-12-26T12:07:08.287Z'
review_due: '2027-06-24'
language: zh
aliases:
  - Data-Centric Machine Learning
  - 数据全生命周期
  - 数据选择与加权
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-26T12:07:08.287Z'
  reviewDue: '2027-06-24'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Data_Centric_Machine_Learning_zh'
  chunking: markdown-heading-v1
source_ids: []
source_path: wiki/Data_Centric_Machine_Learning_zh.md
---
**以数据为中心的机器学习**研究训练样本的取舍如何改变模型。同一条记录可能因为少见而格外有价值，也可能因为看起来异常而被赋予很低的权重。训练结束后，数据提供者还可能要求删除它。

## 数据生命周期

1. **[数据生成](./Synthetic_Data_and_Model_Collapse_zh.md)** 新模型反复使用上一代模型生成的样本，经过多轮筛选，哪些特征还能保留下来？
2. **[样本选择与加权](./Data_Selection_zh.md)** 计算资源或通信预算有限时，怎样把训练机会留给能提供新信息的样本？
3. **[数据删除与机器遗忘](./Machine_Unlearning_zh.md)** 收到删除请求后，模型的哪些部分需要更新？怎样检验更新后的模型与重新训练的结果有多接近？

## 少见的样本为什么容易被误删

本地验证者能判断一个新样本与已有记录有多相似，却未必见过足够多的罕见情形。通过[多方协作评估](./Collaborative_Evaluation_zh.md)，它可以参考其他参与方的经验，区分陌生的样本和错误的样本。获取这些信息需要通信，这就把数据筛选与[网络设计](./AI_and_Networks_zh.md)联系起来。

## 怎样改变已经训练好的模型

从存储系统中删除一条记录，模型的参数并不会随之改变。乔鑫宝关于[认证删除](./Hessian_Free_Online_Certified_Unlearning_zh.md)和[随机森林](./DynFrs_zh.md)的研究讨论如何更新模型本身。若目标是改善公平性或鲁棒性，[软加权遗忘](./Soft_Weighted_Machine_Unlearning_zh.md)进一步考察应该把样本的影响降低多少。

## 论文

| 论文 | 会议 |
| --- | --- |
| [无 Hessian 在线认证遗忘](./Hessian_Free_Online_Certified_Unlearning_zh.md) | ICLR 2025，2025年4月24日至28日，新加坡。 |
| [DynFrs：随机森林机器遗忘高效框架](./DynFrs_zh.md) | ICLR 2025，2025年4月24日至28日，新加坡。 |
| [超越二元擦除：用于公平性与鲁棒性的软加权遗忘](./Soft_Weighted_Machine_Unlearning_zh.md) | AAAI 2026，2026年1月20日至27日，新加坡。 |
| [样本选择偏差何以促成模型坍缩](./When_Sample_Selection_Bias_Precipitates_Model_Collapse_zh.md) | ICML 2026，2026年7月6日至11日，首尔。 |

## 参见

- [样本选择偏差](./Sample_Selection_Bias_zh.md)
- [影响函数](./Influence_Functions_zh.md)
- [公平性与鲁棒性](./Fairness_and_Robustness_zh.md)
