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
name: 'DynFrs: An Efficient Framework for Machine Unlearning in Random Forest'
language: zh
summary: ICLR 2025 论文，研究随机森林中的高效机器遗忘。
dates: 2025年4月24日至28日
authors:
  - Shurong Wang
  - 沈卓洋
  - Xinbao Qiao
  - Tongning Zhang
  - 张萌
venue: ICLR 2025
location: 'Singapore EXPO, Singapore'
year: 2025
status: ICLR 2025 poster
publication_type: 会议论文
links:
  - label: ICLR 2025 会议官网
    url: 'https://iclr.cc/Conferences/2025'
  - label: OpenReview
    url: 'https://openreview.net/forum?id=nsCOeCLR8e'
  - label: arXiv
    url: 'https://arxiv.org/abs/2410.01588'
  - label: Code
    url: 'https://github.com/shurongwang/DynFrs'
paper_highlight:
  tldr: >-
    随机森林的精确遗忘可以转化为动态数据结构维护：通过树子采样限制每个样本影响的范围，再用惰性标记把子树重建推迟到实际查询时。这样能同时支持删除、插入和预测，并保持与重训练的分布等价性。
  image: /papers/dynfrs/overview.webp
  image_alt: DynFrs 惰性标记策略：删除节点、标记节点与延迟子树重建。
  width: 1008
  height: 252
  poster:
    image: /papers/dynfrs/poster-preview.webp
    image_alt: 论文会议海报。
    width: 1200
    height: 675
  figures:
    - image: /papers/dynfrs/complexity-guarantees.webp
      image_alt: DynFrs 训练与更新的复杂度保证（定理 2 和定理 3）。
      width: 1800
      height: 947
    - image: /papers/dynfrs/overview.webp
      image_alt: 利用惰性标记延迟子树重建的方法。
      width: 1008
      height: 252
    - image: /papers/dynfrs/figure-2.webp
      image_alt: 不同树子采样比例下的预测精度（图 2）。
      width: 889
      height: 702
research_parent: Machine_Unlearning_zh
translation_of: DynFrs
---
删除一条训练记录时，随机森林里只有部分树用过它。**DynFrs** 先限制每条记录参与训练的树数，再把受影响子树的重建推迟到预测确实需要时。这样既能加快响应，又能让删除后森林的分布与用剩余数据重新训练所得的分布一致。

该论文由汪树荣、沈卓洋、**[[Xinbao_Qiao|乔鑫宝]]**、Tongning Zhang、张萌合著，获 ICLR 2025 录用。

![DynFrs ICLR 2025 poster](/papers/dynfrs/poster.webp)

## 概述

在[[Random_Forest|随机森林]]中，一条记录可能影响节点选用哪个特征来划分样本。删掉这条记录，其他样本经过的路径也可能改变。由于节点的划分是离散的，其他模型常用的梯度校正方法很难直接套用。

在线系统会交替收到添加、删除和预测请求。为了实现精确的[[Machine_Unlearning|机器遗忘]]，系统在决定修复哪些树、何时重建时，还需要考虑训练过程的随机性。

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

在[[Machine_Unlearning|机器遗忘]]中，[[Random_Forest|随机森林]]的结构允许系统只修复受影响的部分。[[Hessian_Free_Online_Certified_Unlearning|Hessian-Free Online Certified Unlearning]] 则利用训练轨迹估计可微模型的变化。两者都涉及[[Trustworthy_AI|可信 AI]] 研究中的同一个问题。更新后的模型需要在什么意义上与重新训练的模型一致？
