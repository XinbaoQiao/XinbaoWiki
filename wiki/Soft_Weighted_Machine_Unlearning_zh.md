---
type: publication
title: 'Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness'
description: AAAI 2026 论文，研究用于公平性与鲁棒性修正的软加权机器遗忘。
tags:
  - zh
  - publication
  - paper
  - accepted
  - aaai-2026
  - machine-unlearning
timestamp: '2026-05-05T23:25:14+08:00'
modified: '2026-12-26T13:34:25.269Z'
content_hash: 'sha256:f3b67d008454f554b5572c23f5b5c7869757960523965986ae9465f9378ef5de'
reviewed_at: '2026-12-26T13:35:40.378Z'
review_due: '2027-12-26'
name: 'Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness'
language: zh
summary: AAAI 2026 论文，研究用于公平性与鲁棒性修正的软加权机器遗忘。
dates: 2026年1月20日至27日
authors:
  - Xinbao Qiao
  - Ningning Ding
  - Yushi Cheng
  - 张萌
venue: AAAI 2026
location: 'Singapore EXPO, Singapore'
year: 2026
status: accepted
publication_type: 会议论文
links:
  - label: AAAI 2026 会议官网
    url: 'https://aaai.org/conference/aaai/aaai-26/'
  - label: OpenReview
    url: 'https://openreview.net/forum?id=bCPJ6Jiqv7'
  - label: arXiv
    url: 'https://arxiv.org/abs/2505.18783'
  - label: AAAI article
    url: 'https://ojs.aaai.org/index.php/AAAI/article/view/39681'
paper_highlight:
  tldr: >-
    用二元删除改善公平性或鲁棒性时，也可能丢失有用信息。软加权遗忘为每个样本分配有针对性的连续权重，在目标纠偏与模型效用之间进行细粒度权衡，减少过度遗忘带来的损失。
  image: /papers/soft-weighted/overview.webp
  image_alt: 硬加权与软加权在影响评估、数据重加权和模型修正三个阶段的对比。
  width: 1398
  height: 396
  figures:
    - image: /papers/soft-weighted/overview.webp
      image_alt: 软加权机器遗忘框架。
      width: 1398
      height: 396
    - image: /papers/soft-weighted/figure-1.webp
      image_alt: 效用与公平性或鲁棒性的实际变化（图 1）。
      width: 1116
      height: 707
    - image: /papers/soft-weighted/figure-2.webp
      image_alt: 不同数据集上的公平性与鲁棒性表现（图 2）。
      width: 1778
      height: 1400
research_parent: Machine_Unlearning_zh
translation_of: Soft_Weighted_Machine_Unlearning
---
一条样本可能拉大不同群体之间的误差差距，却又有助于提高整体预测准确率。它的影响应该保留多少？作者研究能否逐条调整样本权重，在改善公平性或鲁棒性的同时尽量保留模型的预测效用。

**[[Xinbao_Qiao|乔鑫宝]]**、丁宁宁、程雨诗、张萌合著的论文获 AAAI 2026 录用。

## 概述

一份删除请求会指定需要移除的记录。如果目标是缩小群体间的错误率差距，或让模型更能抵御噪声，研究者还要判断哪些样本值得调整，以及调整多少。

作者把修正过头的情况称为**过度遗忘（over-unlearning）**。把损害某项指标的样本全部删除，可能降低总体准确率，使群体差距反向扩大，或丢弃原本影响很小的样本。

## 方法

该方法为每个样本分配连续权重。算法根据估计出的样本影响求解凸二次规划，再用求得的权重更新模型。

模型修正分三步进行。

1. 估计该样本对所选公平性或鲁棒性指标以及效用的影响。
2. 在效用损失上限的约束下，联合求解所有样本的权重。
3. 用求得的权重，通过影响函数或其他校正方法更新模型。

![软加权机器遗忘框架](/papers/soft-weighted/framework.webp)

## 关键启示

- **同一个样本对不同目标的作用可能相反。** 同时估计两种影响，有助于判断删除这条样本要付出什么代价。
- **连续权重允许部分修正。** 效用损失的上限约束了算法为改善目标指标可以作出的调整。
- **降低权重后，记录仍可能影响模型。** 仅凭公平性或鲁棒性有所改善，无法证明指定记录的影响已经消除。

## 结果

实验覆盖表格、图像和文本数据集，包括 Adult、Bank、Jigsaw、CelebA 以及 CIFAR 鲁棒性评估。论文报告软加权方法比硬加权方案更稳定地改善公平性或鲁棒性指标，同时降低效用损失。

留一法（leave-one-out）与影响函数分析显示，对目标指标有害的样本并不总是对效用有害。因此，“删除或保留”的二元规则对修正驱动遗忘而言过于粗糙。

## 定位

这项[[Machine_Unlearning|机器遗忘]]研究借助[[Influence_Functions|影响函数]]调整各条记录的作用。修正目标来自[[Trustworthy_AI|可信 AI]] 研究，需要在模型效用之外考察[[Fairness_and_Robustness|公平性与鲁棒性]]。针对明确的删除请求，[[Hessian_Free_Online_Certified_Unlearning|Hessian-Free Online Certified Unlearning]] 研究怎样为移除样本提供形式化保证。
