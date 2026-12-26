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
modified: '2026-12-26T12:02:04.250Z'
content_hash: 'sha256:515320130cb480919d8b3db1404da2f2bcd402aa27e84138fc59a160d715adcc'
reviewed_at: '2026-12-26T12:02:47.133Z'
review_due: '2027-03-26'
name: Hessian-Free Online Certified Unlearning
language: zh
summary: ICLR 2025 论文，研究无显式 Hessian 求逆的高效认证机器遗忘。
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
    在训练过程中记录样本的轨迹影响，可将后续删除转化为向量相加。该方法利用 Hessian 向量积避免显式构造或求逆
    Hessian，并在论文假设下提供相对重训练的认证近似保证。
  image: /papers/hessian-free/overview.webp
  image_alt: 论文海报中经验风险最小化器重加权与模型更新轨迹重加权的方法对比。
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
从经过随机更新训练的模型中删除样本，代价可能很高。论文提出的认证遗忘方法先利用训练轨迹进行预计算，再将删除请求转化为在线向量更新，省去显式存储 Hessian 矩阵、求逆和反复训练的开销。

**[[Xinbao_Qiao|乔鑫宝]]**、张萌、唐茗、魏尔敏合著的论文获 ICLR 2025 录用。

![Hessian-Free Online Certified Unlearning ICLR 2025 poster](/papers/hessian-free/poster.webp)

## 概述

论文研究 [[Certified_Data_Removal|认证数据删除]]。早期认证遗忘方法常使用基于二阶统计量的 Newton 式校正，但在高维或过参数化模型中，构造、存储或求逆 Hessian 都可能不可承受。本文的关键转变是把训练视为一条随机优化轨迹，而不是只看最终最优点。

具体来说，算法为每个样本记录轨迹统计，近似“若该样本在随机训练过程中缺席，模型会如何变化”。这种视角弱化了严格凸经验风险最小化假设，也避免了直接处理完整 Hessian 矩阵。

## 方法

方法通过仿射随机递推，为每个训练样本累积一个近似影响向量。该向量跟踪完整数据训练模型与删除某样本后反事实模型之间的差异。更新通过 Hessian–向量积计算，无需显式构造完整 Hessian 矩阵，同时保留认证式近似保证。

预计算完成后，在线删除具有加性结构：一批删除请求可以通过求和已存储的逐样本近似向量，并对当前模型施加一次向量更新来处理。

## 关键启示

- **删除成本取决于训练阶段的设计。** 在训练时记录逐样本信息，可以减少收到删除请求后所需的计算。
- **训练轨迹包含可复用的数据影响信息。** 保存的轨迹统计支持后续向量更新，无需显式构造或求逆完整 Hessian。
- **效率与认证保证可以共同设计。** 该方法将低成本更新与相对于重新训练的形式化近似保证相结合。
- **模型生命周期应包含对未来删除请求的准备。** 在训练阶段考虑数据移除，有助于降低后续维护成本。

## 结果

论文报告毫秒级遗忘执行时间，并相对于基于 Hessian 的认证遗忘基线显著降低时间和存储成本。在大规模应用实验中，该方法通过向量加法删除样本，同时保持接近重新训练的测试精度。

论文还通过成员推断（membership inference）分析，考察多次模型发布可能带来的隐私泄漏风险。

## 定位

该工作属于 [[Machine_Unlearning|机器遗忘]]、[[Certified_Data_Removal|认证数据删除]] 和 [[Trustworthy_AI|可信 AI]]。在乔鑫宝的论文记录中，它是可微模型方向的遗忘工作；[[DynFrs|DynFrs]] 则是树模型方向的精确遗忘工作。
