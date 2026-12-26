---
type: publication
title: 'DynFrs: An Efficient Framework for Machine Unlearning in Random Forest'
description: ICLR 2025 论文，研究随机森林中的高效机器遗忘。
tags:
  - zh
  - publication
  - paper
  - iclr-2025-poster
  - iclr-2025
timestamp: '2026-05-05T23:25:14+08:00'
modified: '2026-12-26T13:34:25.230Z'
content_hash: 'sha256:05150a1ab97688323146f7c6ac5b8210c65d157386a174cc7a6b95e46f8ee211'
reviewed_at: '2026-12-26T13:35:40.368Z'
review_due: '2027-03-26'
language: zh
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-26T13:35:40.368Z'
  reviewDue: '2027-03-26'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:DynFrs_zh'
  chunking: markdown-heading-v1
source_ids:
  - src-19cdc04d387acf77
  - src-3234eea5652932e1
  - src-508cc93a8723d9eb
  - src-da17eb3884244bd3
source_path: wiki/DynFrs_zh.md
---
删除一条训练记录时，随机森林里只有部分树用过它。**DynFrs** 先限制每条记录参与训练的树数，再把受影响子树的重建推迟到预测确实需要时。这样既能加快响应，又能让删除后森林的分布与用剩余数据重新训练所得的分布一致。

该论文由汪树荣、沈卓洋、**[乔鑫宝](./Qiao_Xinbao_zh.md)**、Tongning Zhang、张萌合著，获 ICLR 2025 录用。

![DynFrs ICLR 2025 poster](/papers/dynfrs/poster.webp)

## 概述

在[随机森林](./Random_Forest_zh.md)中，一条记录可能影响节点选用哪个特征来划分样本。删掉这条记录，其他样本经过的路径也可能改变。由于节点的划分是离散的，其他模型常用的梯度校正方法很难直接套用。

在线系统会交替收到添加、删除和预测请求。为了实现精确的[机器遗忘](./Machine_Unlearning_zh.md)，系统在决定修复哪些树、何时重建时，还需要考虑训练过程的随机性。

## 方法

每次请求要做多少工作，取决于三项设计。

- **OCC(q)**：树子采样规则，使每个训练样本只出现在 $T$ 棵树中的 $\lceil qT\rceil$ 棵；
- **LZY**：延迟标记（lazy-tag）机制，将子树重建推迟到后续查询真正经过受影响路径时；
- **ERT**：使用极端随机树（Extremely Randomized Tree）作为基学习器，通过随机划分候选降低树结构对局部样本变化的敏感性。

![DynFrs lazy-tag 策略](/papers/dynfrs/lazy-tags.webp)

## 关键启示

- **精确遗忘也可以是数据结构问题。** 检验标准是更新后的森林与去掉该记录后重新训练得到的森林是否具有相同的分布。
- **记录参与训练的范围决定了修复范围。** 每条记录只分配给部分树，就能限制需要更新的树数。
- **快速删除可能把开销留给后续预测。** 在混合请求流中同时测量修改和查询延迟，才能看出预测要为延迟重建付出多少代价。

## 结果

OpenReview 论文报告 DynFrs 相比已有随机森林遗忘方法实现数量级加速，同时保持或提高预测准确率。论文 PDF 报告相对朴素重新训练有 4000 到 1,500,000 倍加速，相对 DaRE 在顺序遗忘中有 22 到 523 倍加速；在大规模数据集的混合在线流中，修改请求延迟约为 0.12 ms，查询请求约为 1.3 ms。

作者分别评估了顺序删除和批量删除。树子采样限制了每条记录涉及的树数，延迟标记则允许多次修改累积到下一次查询经过相应子树时再一起处理。

## 定位

在[机器遗忘](./Machine_Unlearning_zh.md)中，[随机森林](./Random_Forest_zh.md)的结构允许系统只修复受影响的部分。[Hessian-Free Online Certified Unlearning](./Hessian_Free_Online_Certified_Unlearning_zh.md) 则利用训练轨迹估计可微模型的变化。两者都涉及[可信 AI](./Trustworthy_AI_zh.md) 研究中的同一个问题。更新后的模型需要在什么意义上与重新训练的模型一致？
