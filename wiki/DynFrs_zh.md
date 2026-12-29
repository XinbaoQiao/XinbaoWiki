---
type: publication
title: 'DynFrs: An Efficient Framework for Machine Unlearning in Random Forest'
description: DynFrs 可以把多次删除合并为一次分支重建，并保证更新后的随机森林与用剩余数据重新训练的森林同分布。
tags:
  - zh
  - publication
  - paper
  - iclr-2025-poster
  - iclr-2025
timestamp: '2026-05-05T23:25:14+08:00'
modified: '2026-12-29T09:04:49.226Z'
content_hash: 'sha256:7a5d73883856d657928d14cdcf5a1f121f0e751675c52b99288bff850c4cad08'
reviewed_at: '2026-12-29T09:06:14.704Z'
review_due: '2027-03-29'
name: 'DynFrs: An Efficient Framework for Machine Unlearning in Random Forest'
language: zh
summary: DynFrs 可以把多次删除合并为一次分支重建，并保证更新后的随机森林与用剩余数据重新训练的森林同分布。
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
    连续删除记录可能让随机森林反复重建同一分支。DynFrs
    限制每条记录参与训练的树数，等预测用到该分支时再合并处理多次修改。这样既减少了重复计算，又保证更新后的森林与重训练结果同分布，代价是触发重建的查询可能更慢。
  image: /papers/dynfrs/overview.webp
  image_alt: 删除记录后，算法标记受影响的节点。只有后续预测经过这些节点时，才需要重建相应的分支。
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
在随机森林中，删除一条记录可能改变多个节点的分裂规则，导致大范围的子树重建。**DynFrs** 限制每条样本参与训练的树数，并将同一子树上的多次更新合并到一次按需重建中。该框架在降低更新成本的同时，保证删除后的森林与在剩余数据上重新训练的森林同分布。

*作者*　汪树荣、沈卓洋、**[[Xinbao_Qiao|乔鑫宝]]**、Tongning Zhang、张萌。

![DynFrs ICLR 2025 poster](/papers/dynfrs/poster.webp)

## 概述

[[Random_Forest|随机森林]]综合多棵决策树的预测。每棵树都要学习一系列规则，把记录分到不同的组。删去一条记录后，某个节点的分组规则可能改变，其他记录也会因此走向不同的分支。

训练决策树时会用到随机抽样。这里的**精确遗忘**要求更新后的森林与在剩余数据上从头训练得到的森林服从相同的概率分布。两次训练得到的树可以长得不一样。

## 方法

DynFrs 把每条记录分配给固定比例的树，并在每个节点随机抽取候选的分裂规则。删除一条记录时，只需检查接收过它的树。

如果某个节点的分裂规则需要改变，算法可以先在这里做标记。下一次预测经过这个节点之前，可能又有几条记录发生变化。系统可以等到那时，用最新的数据一次完成重建。

![DynFrs lazy-tag 策略](/papers/dynfrs/lazy-tags.webp)

## 结果

在关闭延迟重建的逐条删除实验中，DynFrs 的删除速度为对照方法 DaRE 的 22 至 523 倍。研究者另用增删记录和预测交替出现的请求流，评估延迟重建的效果。[^forest]

在 Higgs 数据集的一组 25 线程实验中，系统处理了 50 万次新增、50 万次删除和 100 万次查询。新增和删除平均每次都约需 0.12 毫秒。查询可能触发分支重建，平均每次约需 1.22 毫秒。

## 关键启示

- **局部更新范围** 训练时限定每条记录参与哪些树，就能限制日后删除它时可能引发的重算范围。
- **删除与预测延迟** 推迟重建可以合并重复工作。只统计删除耗时，会漏掉后续预测承担的修复成本。

## 相关研究

[[Machine_Unlearning|机器遗忘]]的实现取决于模型保存训练信息的方式。DynFrs 修复树结构，[[Hessian_Free_Online_Certified_Unlearning|在线认证遗忘]]则估计可微模型的参数变化。

[^forest]: [论文原文](https://arxiv.org/abs/2410.01588)第 5 节、表 13 的第 2 种设置。
