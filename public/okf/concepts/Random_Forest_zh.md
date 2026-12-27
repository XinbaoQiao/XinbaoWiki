---
type: 模型族
title: 随机森林
description: 随机森林汇总多棵决策树的预测。删除一条记录时，只有用过它的树可能需要重建。
tags:
  - zh
  - research
  - model
  - 模型族
timestamp: '2026-05-05T23:25:14+08:00'
modified: '2026-12-27T13:43:31.308Z'
content_hash: 'sha256:16cd43e6df2e9cf162810197a1850d00673ce49d424b1fb22f9b85048883f561'
reviewed_at: '2026-12-27T13:46:48.511Z'
review_due: '2027-06-25'
language: zh
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-27T13:46:48.511Z'
  reviewDue: '2027-06-25'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Random_Forest_zh'
  chunking: markdown-heading-v1
source_ids: []
source_path: wiki/Random_Forest_zh.md
---
**随机森林**由多棵决策树组成。训练时，各棵树可以随机抽取不同的样本或特征。预测时，同一条输入沿每棵树的分支到达一个叶节点，森林再汇总各棵树给出的预测。[^breiman]

## 随机森林的更新范围

删除一条记录会改变它所到达的叶节点的统计量。如果这条记录还影响了上游节点的划分，整个子树都可能需要更新。记录每个样本参与训练的树，可以缩小更新范围。

## DynFrs 的延迟更新

DynFrs 在收到删除请求时先标记受影响的分支。若几条请求涉及同一分支，等预测用到它时就能合并重建。这种[机器遗忘](./Machine_Unlearning_zh.md)方法把部分计算推迟到了预测阶段。在通过[网络](./AI_and_Networks_zh.md)提供服务时，删除耗时和下一次查询的等待时间都需要测量。

## 参见

- [DynFrs](./DynFrs_zh.md)

[^breiman]: Leo Breiman 2001 年发表在 Machine Learning 的 “Random Forests” 是该模型族的标准参考。
