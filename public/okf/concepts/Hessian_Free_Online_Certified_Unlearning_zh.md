---
type: publication
title: Hessian-Free Online Certified Unlearning
description: ICLR 2025 论文，研究无显式 Hessian 求逆的高效认证机器遗忘。
tags:
  - zh
  - publication
  - paper
  - iclr-2025-poster
  - iclr-2025
timestamp: '2026-05-05T23:25:14+08:00'
modified: '2026-12-26T13:34:25.239Z'
content_hash: 'sha256:7de08ccba3d6153d4a77e143a9460b6e2bc012f2b198a96c5877ed3a853595bd'
reviewed_at: '2026-12-26T13:35:40.369Z'
review_due: '2027-03-26'
language: zh
lifecycle:
  status: active
  confidence: 0.9
  review: periodic
  retention: semantic memory
  reviewedAt: '2026-12-26T13:35:40.369Z'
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
如果一条样本从未出现，模型会有什么不同？作者在随机训练过程中逐步估计这项差异。收到删除请求后，系统只需利用已经保存的估计向量更新模型。在论文给定的假设下，这一近似有理论误差保证。

**[乔鑫宝](./Qiao_Xinbao_zh.md)**、张萌、唐茗、魏尔敏合著的论文获 ICLR 2025 录用。

![Hessian-Free Online Certified Unlearning ICLR 2025 poster](/papers/hessian-free/poster.webp)

## 概述

在[认证数据删除](./Certified_Data_Removal_zh.md)中，比较的基准是去掉指定记录后重新训练的模型。早期方法常用牛顿法校正来近似这一结果。模型参数很多时，存储 Hessian 矩阵并求逆的成本可能过高。

作者沿着随机更新的轨迹，追踪一个样本如何影响后续训练。这样就能放宽对严格凸经验风险最小化的要求。

## 方法

方法通过仿射随机递推，为每个训练样本累积一个近似影响向量。该向量跟踪完整数据训练模型与删除某样本后反事实模型之间的差异。更新通过 Hessian–向量积计算，无需显式构造完整 Hessian 矩阵，同时保留认证式近似保证。

收到一批删除请求时，系统将涉及的样本向量相加，再用总和对模型做一次更新。

## 关键启示

- **训练时就能为删除做准备。** 预先记录各个样本的影响，可以减少后续处理请求的计算量。
- **成本要放到整个模型生命周期中衡量。** 快速响应删除请求依赖前期计算，也需要存储每个样本的向量。
- **准确率与认证回答不同的问题。** 测试准确率接近，说明预测效用得以保留。认证则在给定假设下约束更新结果与重新训练之间的差异。

## 结果

论文报告毫秒级遗忘执行时间，并相对于基于 Hessian 的认证遗忘基线显著降低时间和存储成本。在大规模应用实验中，该方法通过向量加法删除样本，同时保持接近重新训练的测试精度。

论文还通过成员推断（membership inference）分析，考察多次模型发布可能带来的隐私泄漏风险。

## 定位

在[机器遗忘](./Machine_Unlearning_zh.md)中，这项研究估计一个样本如何改变可微模型的训练轨迹。面对同样的删除请求，[DynFrs](./DynFrs_zh.md) 通过修复树结构来更新随机森林。从[可信 AI](./Trustworthy_AI_zh.md) 的角度看，关键在于每种方法能对更新后的模型给出什么保证。
