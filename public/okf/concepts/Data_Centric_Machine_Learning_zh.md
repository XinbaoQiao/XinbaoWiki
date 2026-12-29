---
type: 研究方向
title: 以数据为中心的机器学习
description: 训练数据的取舍决定模型能学到什么、哪些群体的经验能得到体现，以及哪些影响会在训练后持续存在。
tags:
  - zh
  - research
  - area
  - 研究方向
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-29T18:52:48.942Z'
content_hash: 'sha256:c019cc84966616116a6ee65f01c9a2cd544b180201bf05996c0feac83d35bd8a'
reviewed_at: '2026-12-29T18:53:22.421Z'
review_due: '2027-06-27'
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
  reviewedAt: '2026-12-29T18:53:22.421Z'
  reviewDue: '2027-06-27'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Data_Centric_Machine_Learning_zh'
  chunking: markdown-heading-v1
source_ids:
  - src-508cc93a8723d9eb
  - src-766234e11681dad2
  - src-998b6c4324199ad3
source_path: wiki/Data_Centric_Machine_Learning_zh.md
---
一份训练集反映了人们选择观察什么、纳入谁的经验，又纠正了哪些错误。[乔鑫宝](./Qiao_Xinbao_zh.md)从**以数据为中心的机器学习**视角研究这些选择怎样影响预测。一个长期目标是让人们在模型投入使用后仍有机会改变这些选择。例如，一个在原始数据中代表性不足的群体，可以指出遗漏的情形、补充更合适的证据，并核实模型对这一群体的判断是否真的有所改善。

## 数据获取

[合成数据生成](./Synthetic_Data_zh.md)可以补充训练集中稀缺的样本。若筛选器只以本地记录为参照，就可能低估有效但少见的样本。反复使用筛选后的数据训练生成模型，会使这种偏差逐代累积，甚至加速[模型坍缩](./Synthetic_Data_and_Model_Collapse_zh.md)。[多方协作评估](./Collaborative_Evaluation_zh.md)利用不同站点的观测构建共同参考分布，减轻局部筛选偏差。

## 数据使用

[样本选择与加权](./Data_Selection_zh.md)决定每条记录在训练中起多大作用。若删去一条记录能缩小群体间的误差差距，却也降低总体准确率，可以尝试调低它的权重，保留部分有用信息。多方共同训练时，[设备之间能交换的信息](./AI_and_Networks_zh.md)也限制了各方对样本价值的判断。

## 数据删除

[机器遗忘](./Machine_Unlearning_zh.md)旨在消除指定训练记录对模型的影响，以剔除这些记录后重新训练的模型为参照。DynFrs 通过限制单条记录影响的树数和按需重建子树，实现随机森林的精确遗忘。对于采用梯度法训练的模型，在线认证遗忘利用训练轨迹预计算参数修正量，并根据误差界校准噪声。

## 论文

| 论文 | 会议 |
| --- | --- |
| [When Sample Selection Bias Precipitates Model Collapse](./When_Sample_Selection_Bias_Precipitates_Model_Collapse_zh.md) | [ICML 2026](https://icml.cc/Conferences/2026)，2026年7月6日至11日，韩国首尔。 |
| [Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness](./Soft_Weighted_Machine_Unlearning_zh.md) | [AAAI 2026](https://aaai.org/conference/aaai/aaai-26/)，2026年1月20日至27日，新加坡。 |
| [Hessian-Free Online Certified Unlearning](./Hessian_Free_Online_Certified_Unlearning_zh.md) | [ICLR 2025](https://iclr.cc/Conferences/2025)，2025年4月24日至28日，新加坡。 |
| [DynFrs: An Efficient Framework for Machine Unlearning in Random Forest](./DynFrs_zh.md) | [ICLR 2025](https://iclr.cc/Conferences/2025)，2025年4月24日至28日，新加坡。 |

## 参见

- [样本选择偏差](./Sample_Selection_Bias_zh.md)
- [影响函数](./Influence_Functions_zh.md)
