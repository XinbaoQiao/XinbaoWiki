---
type: publication
title: 'Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness'
description: 调整样本权重有助于缩小群体间的错误率差距，同时保留直接删除样本会丢掉的预测信息。
tags:
  - zh
  - publication
  - paper
  - accepted
  - aaai-2026
  - machine-unlearning
timestamp: '2026-05-05T23:25:14+08:00'
modified: '2026-12-29T09:04:49.335Z'
content_hash: 'sha256:24ecce4126c18ed969b5e55721f4d87d69c8c7174ad9f5c750849bdb9faf854f'
reviewed_at: '2026-12-29T09:06:14.704Z'
review_due: '2027-12-29'
name: 'Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness'
language: zh
summary: 调整样本权重有助于缩小群体间的错误率差距，同时保留直接删除样本会丢掉的预测信息。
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
    删除一条加剧偏差的样本，也可能丢掉有助于准确预测的信息。软加权遗忘在限制预估效用损失的条件下，分别调整每条样本的权重。在改善公平性或对抗鲁棒性的实验中，这种方法通常比直接删除样本更能保留模型的预测能力。
  image: /papers/soft-weighted/overview.webp
  image_alt: 两条路径从同一组影响估计出发。一条决定保留或删除每个样本，另一条先调节样本的权重，再更新模型。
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
一条训练记录可能同时提高预测准确率、扩大群体间的错误率差距。直接删除这类记录会损失部分预测价值。**软加权遗忘**将二元删除推广为连续的样本重加权，通过凸二次规划在预估效用损失约束下优化公平性或对抗鲁棒性。

*作者*　**[[Xinbao_Qiao|乔鑫宝]]**、丁宁宁、程雨诗、张萌。

## 概述

删除请求通常会指明要移除哪条记录。要缩小群体之间的错误率差距，研究者还需要决定调整哪些样本、各调多少。把所有扩大差距的样本一律删除，可能损害整体准确率，甚至让原本占优的群体转为劣势。作者将这种现象称为**过度遗忘**。

## 方法

研究者分别估计改变一条样本的权重会怎样影响目标指标和预测效用，再用凸二次规划共同确定各条样本的权重。优化过程限制预计的效用损失，允许部分样本增权、部分样本降权。最后，研究者用[[Influence_Functions|影响函数]]等方法把权重变化转化为模型更新。

![软加权机器遗忘框架](/papers/soft-weighted/framework.webp)

## 结果

在 Adult 收入预测实验中，研究者每次删去一条记录，观察公平性和准确率的变化。删除一些记录能改善公平性，却会降低准确率。删除另一些记录则能同时改善两项指标。把这两类记录同等处理，会损失有用的信息。[^study]

在论文测试的表格、图像和文本任务中，与直接决定保留或删除样本相比，软加权方法在改善公平性或对抗鲁棒性时，通常能保留更多预测效用。

## 关键启示

- **重加权的效用约束** 优化时限制的是预计的效用损失。模型更新后，还需要用未参与训练的数据检验准确率的实际变化。
- **模型修正与数据删除** 即使每条样本仍在影响模型，群体差距也可能缩小。仅凭差距缩小，无法证明某条记录的影响已经消除。

## 相关研究

这项工作把[[Data_Selection|样本加权]]与[[Fairness_and_Robustness|公平性和鲁棒性]]联系起来。[[Hessian_Free_Online_Certified_Unlearning|认证遗忘]]关注另一类要求，即在收到删除请求后，限制指定记录对模型的影响。

[^study]: [论文原文](https://arxiv.org/abs/2505.18783)图 1 和第 4、5 节。
