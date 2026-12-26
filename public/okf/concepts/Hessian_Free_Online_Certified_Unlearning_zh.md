---
type: publication
title: Hessian-Free Online Certified Unlearning
description: 在线认证遗忘利用模型的训练轨迹估计删除记录的影响，并给出与重训练结果的差异保证。
tags:
  - zh
  - publication
  - paper
  - iclr-2025-poster
  - iclr-2025
timestamp: '2026-05-05T23:25:14+08:00'
modified: '2026-12-26T20:18:55.550Z'
content_hash: 'sha256:f52d88a152b796706e471d8cb0bca8db80a0d41be19ebac6323a06ee618cb996'
reviewed_at: '2026-12-26T20:20:48.972Z'
review_due: '2027-03-26'
language: zh
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-26T20:20:48.972Z'
  reviewDue: '2027-03-26'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:Hessian_Free_Online_Certified_Unlearning_zh'
  chunking: markdown-heading-v1
source_ids:
  - src-508cc93a8723d9eb
  - src-65d81b8aca549860
  - src-a0a9b7171dc028d2
  - src-faaafad831fbefc5
source_path: wiki/Hessian_Free_Online_Certified_Unlearning_zh.md
---
每收到一条删除请求就重新训练一次模型，累计开销可能远超最初的训练成本。研究者利用模型的更新历史，预先为每条记录算出一份修正量。此后处理删除请求时，系统无需再次读取训练集。

*作者*　**[乔鑫宝](./Qiao_Xinbao_zh.md)**、张萌、唐茗、魏尔敏。

![Hessian-Free Online Certified Unlearning ICLR 2025 poster](/papers/hessian-free/poster.webp)

## 概述

一条记录可能改变训练早期的一次更新，进而影响此后的每一步。要估计少了这条记录会得到怎样的模型，可以沿着训练轨迹追踪这种影响。即使训练在损失函数达到极小值之前就已结束，这种分析仍然适用。

## 方法

训练时，系统保留模型参数的变化轨迹。训练结束后，研究者沿这条轨迹为每条记录估计一个修正向量。计算中只需要用到 Hessian 矩阵与向量的乘积，省去了构造完整矩阵和求逆的开销。

收到删除请求后，系统把待删除记录对应的修正向量相加，用总修正量更新模型，再根据近似误差的上界加入随机噪声。在论文给定的假设下，这一步限制了外界区分更新后模型与重训练模型的能力。[^certificate]

## 结果

研究者在逻辑回归模型和卷积神经网络上重新训练，比较参数的实际变化与预先算出的修正量。他们还测量了连续处理删除请求的耗时和模型准确率。完成预计算后，该方法在所测任务中处理请求所需的计算量低于依赖完整 Hessian 矩阵的对照方法。

## 关键启示

- **计算与存储开销** 快速响应删除请求需要提前付出计算和存储成本。每条记录的修正向量都与模型参数向量等长。
- **预测准确率与删除保证** 两个模型的测试准确率相近，参数仍可能存在差异。认证约束的是发布模型的概率分布，依赖误差上界和加入的噪声。

## 相关研究

[认证数据删除](./Certified_Data_Removal_zh.md)以剩余数据上的重训练结果为参照。面对同样的删除请求，[DynFrs](./DynFrs_zh.md) 利用随机森林的结构，只修复受影响的分支。

[^certificate]: [论文原文](https://arxiv.org/abs/2404.01712)算法 1、定理 4 和第 5 节。
