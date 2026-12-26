---
type: 研究概览
title: 研究
description: AI 与网络、以数据为中心的机器学习，以及如何评估模型决策的可靠性。
tags:
  - zh
  - research
  - overview
  - 研究概览
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-26T12:11:21.804Z'
content_hash: 'sha256:efb85ff1dbac551c6b7d8917ae217af272cf2f3ce749b1d623fc31ba7d37a39b'
reviewed_at: '2026-12-26T12:11:35.372Z'
review_due: '2027-03-26'
language: zh
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-26T12:11:35.372Z'
  reviewDue: '2027-03-26'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Research_zh'
  chunking: markdown-heading-v1
source_ids: []
source_path: wiki/Research_zh.md
---
乔鑫宝研究如何利用分散在不同设备和机构中的数据训练模型。他考察通信条件如何限制信息交换，以及训练样本的取舍怎样改变模型的判断。

## 研究方向

1. **[AI 与网络](./AI_and_Networks_zh.md)** 带宽有限时，设备如何[协同训练模型](./Distributed_Learning_zh.md)，又如何利用各自的经验[共同评估样本](./Collaborative_Evaluation_zh.md)？
2. **[以数据为中心的机器学习](./Data_Centric_Machine_Learning_zh.md)** 从[生成数据](./Synthetic_Data_and_Model_Collapse_zh.md)、[选择样本与分配权重](./Data_Selection_zh.md)到[消除特定记录的影响](./Machine_Unlearning_zh.md)，哪些决策会改变训练结果？

## 当本地经验不足时

筛选合成数据时，通信条件和样本选择会相互影响。某个样本可能完全合理，只是本地验证者很少见到它。如果每轮训练前都把这类样本筛掉，模型就可能逐渐失去生成它们的能力。乔鑫宝与合作者研究了[选择偏差如何促成模型坍缩](./When_Sample_Selection_Bias_Precipitates_Model_Collapse_zh.md)，以及引入多方参考分布的作用。

各方怎样得到共同的参考分布？在[去中心化重心计算](./Decentralized_Free_Support_Wasserstein_Barycenter_zh.md)中，相邻设备交换一组代表点的位置，原始观测仍保留在本地。

## 如何判断结果是否可信

[可信 AI](./Trustworthy_AI_zh.md) 关注的是评估标准。删除一条记录后，更新过的模型与从未见过它的模型有多接近？语言模型在什么情况下有理由改变答案？围绕[大语言模型可靠性](./LLM_Reliability_zh.md)的研究考察了两种情况，一种是[从噪声中看出规律](./Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models_zh.md)，另一种是[听取其他模型的意见后改判](./EviCon_zh.md)。

[研究项目](./Projects_zh.md) · [按年份浏览论文](./Publications_zh.md)
