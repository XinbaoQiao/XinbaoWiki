---
type: publication
title: Hessian-Free Online Certified Unlearning
description: 利用训练轨迹预计算样本级参数修正量，结合误差界校准噪声，实现无需构造或求逆完整 Hessian 矩阵的在线认证遗忘。
tags:
  - zh
  - publication
  - paper
  - iclr-2025-poster
  - iclr-2025
timestamp: '2026-05-05T23:25:14+08:00'
modified: '2026-12-27T14:25:16.645Z'
content_hash: 'sha256:a7ad02cf6bbcad3f2b555b1bcc970257791581a20db99b54ef639339f10d2c6e'
reviewed_at: '2026-12-27T14:25:37.748Z'
review_due: '2027-03-27'
name: Hessian-Free Online Certified Unlearning
language: zh
summary: 利用训练轨迹预计算样本级参数修正量，结合误差界校准噪声，实现无需构造或求逆完整 Hessian 矩阵的在线认证遗忘。
dates: 2025年4月24日至28日
authors:
  - Xinbao Qiao
  - 张萌
  - Ming Tang
  - Ermin Wei
venue: ICLR 2025
location: 'Singapore EXPO, Singapore'
year: 2025
status: ICLR 2025 poster
publication_type: 会议论文
links:
  - label: ICLR 2025 会议官网
    url: 'https://iclr.cc/Conferences/2025'
  - label: OpenReview
    url: 'https://openreview.net/forum?id=C3TrHWanh5'
  - label: arXiv
    url: 'https://arxiv.org/abs/2404.01712'
  - label: Code
    url: 'https://github.com/XinbaoQiao/Hessian-Free-Certified-Unlearning'
paper_highlight:
  tldr: >-
    传统二阶认证遗忘方法需要处理大规模 Hessian
    矩阵。本文沿训练轨迹预计算每条样本的参数修正向量。收到删除请求后，算法合并相关向量，并根据近似误差上界加入噪声，在给定假设下为连续删除提供认证保证。
  image: /papers/hessian-free/overview.webp
  image_alt: 左侧根据训练终点估计样本的影响，右侧沿训练轨迹追踪一次变化如何传递到后续的模型更新。
  width: 1441
  height: 494
  poster:
    image: /papers/hessian-free/poster-preview.webp
    image_alt: 论文会议海报。
    width: 1200
    height: 795
  figures:
    - image: /papers/hessian-free/unlearning-guarantee.webp
      image_alt: 保留原文排版的假设、引理与遗忘保证（定理 4）。
      width: 1800
      height: 1071
    - image: /papers/hessian-free/overview.webp
      image_alt: 经验风险重加权与训练轨迹重加权的对比。
      width: 1441
      height: 494
    - image: /papers/hessian-free/figure-1.webp
      image_alt: 逻辑回归与卷积神经网络上的遗忘验证实验（图 1）。
      width: 1800
      height: 449
research_parent: Machine_Unlearning_zh
translation_of: Hessian_Free_Online_Certified_Unlearning
---
在线认证遗忘需要连续处理删除请求，并限制更新模型与重训练模型之间的分布差异。本文利用训练轨迹和 Hessian–向量积，预先估计每条记录对最终参数的影响。删除时只需合并相应的修正量并加入校准噪声，无需构造或求逆完整的 Hessian 矩阵。

*作者*　**[[Xinbao_Qiao|乔鑫宝]]**、张萌、唐茗、魏尔敏。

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

[[Certified_Data_Removal|认证数据删除]]以剩余数据上的重训练结果为参照。面对同样的删除请求，[[DynFrs]] 利用随机森林的结构，只修复受影响的分支。

[^certificate]: [论文原文](https://arxiv.org/abs/2404.01712)算法 1、定理 4 和第 5 节。
