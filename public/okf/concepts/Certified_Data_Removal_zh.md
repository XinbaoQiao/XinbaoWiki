---
type: 研究概念
title: 认证数据删除
description: 认证数据删除给出可证明的界限，说明更新后的模型与剔除指定记录后重新训练的模型能相差多少。
tags:
  - zh
  - research
  - concept
  - 研究概念
  - machine-unlearning
timestamp: '2026-05-05T23:25:14+08:00'
modified: '2026-12-27T13:43:31.192Z'
content_hash: 'sha256:33ab43840c43c1e26aa1082e59230371fb3433daad1071247dbde20f2490d51d'
reviewed_at: '2026-12-27T13:46:48.511Z'
review_due: '2027-06-25'
language: zh
lifecycle:
  status: active
  confidence: 0.8
  review: periodic or when linked evidence changes
  retention: semantic memory with quality warnings
  reviewedAt: '2026-12-27T13:46:48.511Z'
  reviewDue: '2027-06-25'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Certified_Data_Removal_zh'
  chunking: markdown-heading-v1
source_ids: []
source_path: wiki/Certified_Data_Removal_zh.md
---
在[机器遗忘](./Machine_Unlearning_zh.md)中，即使删除前后的测试准确率完全相同，也无法据此判断模型是否还保留某条记录的影响。**认证数据删除**以剔除该记录后从头训练的模型为参照，对更新结果与参照之间的差异给出可证明的界限。[^certified]

## 删除保证与重训练基准

删除保证需要明确比较对象，例如两组模型参数或两个训练过程产生的模型分布。保证的范围还取决于允许的偏差和误差界成立的假设。

## 无需显式求逆的在线删除

训练结束后，[乔鑫宝](./Qiao_Xinbao_zh.md)与合作者沿着已保存的参数更新轨迹，为每条记录估计一个修正向量。收到删除请求时，系统把相关的修正量相加，再按误差上界加入噪声。保存这些向量可以缩短响应时间，也增加了存储开销。

## 参见

- [无 Hessian 在线认证遗忘](./Hessian_Free_Online_Certified_Unlearning_zh.md)
- [影响函数](./Influence_Functions_zh.md)

[^certified]: Guo 等人在 ICML 2020 的 “Certified Data Removal from Machine Learning Models” 是将删除视为认证式近似重新训练的代表性参考之一。
