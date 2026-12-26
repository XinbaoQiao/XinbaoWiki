---
type: 模型族
title: 随机森林
description: 随机化决策树集成模型及其在 DynFrs 中的高效维护。
tags:
  - zh
  - research
  - model
  - 模型族
timestamp: '2026-05-05T23:25:14+08:00'
modified: '2026-12-26T16:36:32.713Z'
content_hash: 'sha256:f7f4b7176d3aa8dc6eed5da40444f2881179f72006066cb4c94fbe45b7591d37'
reviewed_at: '2026-12-26T16:39:03.899Z'
review_due: '2027-06-24'
language: zh
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-26T16:39:03.899Z'
  reviewDue: '2027-06-24'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Random_Forest_zh'
  chunking: markdown-heading-v1
source_ids: []
source_path: wiki/Random_Forest_zh.md
---
**随机森林** 是由多棵决策树组成的集成模型，训练中通常对样本、特征或划分候选引入随机性。它在表格数据上表现强、相对稳健，并且比许多神经模型更容易检查。[^breiman]

## 随机森林的更新范围

删除一条记录会改变它所到达的叶节点的统计量。如果这条记录还影响了上游节点的划分，整个子树都可能需要更新。记录每个样本参与训练的树，可以缩小更新范围。

## DynFrs 的延迟更新

DynFrs 用延迟标记记录受影响的子树。后续预测经过相应路径时，系统才重建子树。这种[机器遗忘](./Machine_Unlearning_zh.md)方法把部分删除开销推迟到了预测阶段。在通过[网络](./AI_and_Networks_zh.md)提供预测服务的系统中，两类请求的延迟都会影响响应时间。

## 参见

- [DynFrs](./DynFrs_zh.md)

[^breiman]: Leo Breiman 2001 年发表在 Machine Learning 的 “Random Forests” 是该模型族的标准参考。
