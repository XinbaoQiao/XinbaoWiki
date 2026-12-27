---
type: publication
title: When Sample Selection Bias Precipitates Model Collapse
description: 揭示局部参照偏差加速模型坍缩的机制，并利用多个站点共同构建的 Wasserstein 参考分布缓解多样性流失。
tags:
  - zh
  - publication
  - paper
  - accepted
  - icml-2026
  - synthetic-data
timestamp: '2026-06-02T22:56:50+08:00'
modified: '2026-12-27T14:25:16.730Z'
content_hash: 'sha256:0eaf4417f8230b1d4f348d7caed73479ca7157c2d0b1b2f069099398868aa3ea'
reviewed_at: '2026-12-27T14:25:37.748Z'
review_due: '2027-12-27'
name: When Sample Selection Bias Precipitates Model Collapse
language: zh
summary: 揭示局部参照偏差加速模型坍缩的机制，并利用多个站点共同构建的 Wasserstein 参考分布缓解多样性流失。
aliases:
  - 样本选择偏差何以促成模型坍缩
occupation: ICML 2026 paper
dates: 2026年7月6日至11日
authors:
  - Xinbao Qiao
  - Xianglong Du
  - Wei Liu
  - Jingqi Zhang
  - Peihua Mai
  - 张萌
  - Yan Pang
venue: ICML 2026
location: 'COEX Convention & Exhibition Center, Seoul, South Korea'
year: 2026
status: accepted
publication_type: 会议论文
links:
  - label: OpenReview
    url: 'https://openreview.net/forum?id=FFXvnzM254'
  - label: arXiv
    url: 'https://arxiv.org/abs/2606.13732'
  - label: Code
    url: >-
      https://github.com/XinbaoQiao/When-Sample-Selection-Bias-Precipitates-Model-Collapse
  - label: ICML 2026 conference
    url: 'https://icml.cc/Conferences/2026'
paper_highlight:
  tldr: >-
    在递归合成数据训练中，局部筛选可能持续排除全局分布中的尾部样本。论文在高斯模型下分析了选择偏差导致的多样性衰减，并提出跨站点构建 Wasserstein
    参考分布的方法。图像实验表明，共同参照可缓解局部筛选引起的多样性流失。
  image: /papers/model-collapse/overview.webp
  image_alt: 各站点分别提供有关本地分布的信息。共同的参考分布扩大了筛选器判断新样本时可以参照的范围。
  width: 1800
  height: 1626
  poster:
    image: /papers/model-collapse/poster-preview.webp
    image_alt: 论文会议海报。
    width: 1200
    height: 600
  figures:
    - image: /papers/model-collapse/theorem-1.webp
      image_alt: 选择偏差导致模型崩塌：保留原文排版的定理 1。
      width: 1049
      height: 653
    - image: /papers/model-collapse/overview.webp
      image_alt: 协作 Wasserstein 重心构造方法。
      width: 1800
      height: 1626
    - image: /papers/model-collapse/figure-1.webp
      image_alt: 有偏样本筛选下多元高斯模型的崩塌现象（图 1）。
      width: 840
      height: 658
research_parent: Synthetic_Data_and_Model_Collapse_zh
translation_of: When_Sample_Selection_Bias_Precipitates_Model_Collapse
---
当各站点的数据分布不同时，依据本地样本筛选合成数据可能反复剔除全局分布中的尾部样本，加速[[Model_Collapse|模型坍缩]]。本文分析了选择偏差在递归训练中的累积机制，并提出在保留原始数据的条件下跨站点构建 Wasserstein 参考分布。实验表明，这种协作筛选方法能缓解生成数据的多样性流失。

*作者*　**[[Xinbao_Qiao|乔鑫宝]]**、杜相龙、刘巍、张婧琦、麦佩华、张萌、庞严。

![When Sample Selection Bias Precipitates Model Collapse ICML 2026 poster](/papers/model-collapse/poster.webp)

## 概述

假设一家医院用本院的影像记录筛选合成图像。一种疾病在本院很少见，在另一家医院却很常见。剔除这类图像后，下一代模型能学到的相关例子更少，生成这类图像的机会也随之减少。[[Sample_Selection_Bias|样本选择偏差]]就这样逐代累积。

![局部选择偏差会收窄递归合成数据；协作 Wasserstein 验证有助于保持多样性](/papers/model-collapse/teaser.webp)

## 方法

研究者在高斯分布模型中分析了反复保留高分样本的过程，发现生成分布的方差会在一定条件下逐渐缩小。为了扩大参考数据的覆盖范围，他们利用 [[Wasserstein_Geometry|Wasserstein 几何]]汇集多个站点的信息。

第一种做法在生成分布与各站点的真实分布之间取中间分布。第二种做法计算各站点可以重复使用的共同[[Distributed_Wasserstein_Barycenter|重心]]。两种方法都能给单个样本打分，各站点无需汇集原始记录。

## 结果

在 CIFAR-10 和 STL-10 图像实验中，当参考数据具有代表性时，筛选能减缓多样性流失。当各站点看到的样本构成不同时，部分筛选方法的表现反而落后于随机抽样。此时，协作方法能保留更多样的图像。研究者还在 CelebA 上做了比较，发现效果随数据集而异。[^selection]

在一项补充文本实验中，参考材料只涉及科技主题。模型反复用与这些材料相似的文本训练后，对其他主题的覆盖也随之下降。

## 关键启示

- **选择偏差与多样性流失** 把筛选结果与随机抽样作比较，有助于识别筛选本身是否加快了罕见样本的流失。
- **样本质量与分布覆盖** 每张图像都可能看起来合理，整批数据仍可能缺少某些类别。
- **共同参照的覆盖范围** 只有当其他站点见过本地欠缺的样本时，汇集多方信息才有助于补足这部分经验。

## 相关研究

在[[Recursive_Synthetic_Data_Training|递归训练]]中，上一代模型的输出成为下一代的训练数据。[[Collaborative_Evaluation|协作评估]]综合多个站点的分布信息，帮助筛选进入下一轮训练的样本。

[^selection]: [论文原文](https://arxiv.org/abs/2606.13732)图 4、表 2 和图 9。
