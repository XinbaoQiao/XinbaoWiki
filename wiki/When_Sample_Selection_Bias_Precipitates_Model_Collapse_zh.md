---
type: publication
title: When Sample Selection Bias Precipitates Model Collapse
description: ICML 2026 论文，研究本地数据有限时，验证器为何会在多轮训练中持续误删罕见但有效的样本。
tags:
  - zh
  - publication
  - paper
  - accepted
  - icml-2026
  - synthetic-data
timestamp: '2026-06-02T22:56:50+08:00'
modified: '2026-12-26T13:34:25.275Z'
content_hash: 'sha256:96a2131a0c95f3f98fa0df40afb2c984703c7df029ced9b7d45ffd5389b7be31'
reviewed_at: '2026-12-26T13:35:40.380Z'
review_due: '2027-12-26'
name: When Sample Selection Bias Precipitates Model Collapse
language: zh
summary: ICML 2026 论文，研究本地数据有限时，验证器为何会在多轮训练中持续误删罕见但有效的样本。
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
    当验证器只能看到少量且有偏的参考数据时，筛选合成样本反而可能加速模型崩塌。论文通过跨数据孤岛的 Wasserstein
    代理分布扩展验证依据，在不共享原始样本的条件下缓解递归训练中的多样性退化。
  image: /papers/model-collapse/overview.webp
  image_alt: 在分布式参考分布之间迭代构造 Wasserstein 重心的示意图。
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
筛选过的合成样本看起来可能更一致，下一代模型能生成的样本却可能更单一。真实参照有限时，筛选器容易反复排除少见却有效的样本。作者研究这种[[Sample_Selection_Bias|选择偏差]]如何加速[[Model_Collapse|模型坍缩]]，并检验多方共同提供参照能否缓解这一问题。

**[[Xinbao_Qiao|乔鑫宝]]**、杜相龙、刘巍、张婧琦、麦佩华、张萌、庞严合著的论文获 ICML 2026 录用。

![When Sample Selection Bias Precipitates Model Collapse ICML 2026 poster](/papers/model-collapse/poster.webp)

## 概述

在递归训练中，每一代模型都为下一代生成训练样本。偶尔筛掉一条记录只改变当前批次。每一轮都偏爱熟悉的样本，就可能改变后续模型能学到哪些特征。

以医院为例，一家医院用自己的病历评估合成图像，在当地少见的病症可能在别处很常见。各家医院无法汇集原始记录时，低分可能只说明本地经验有限。原本就缺少样本的人群更容易在多轮筛选中逐渐消失。

![局部选择偏差会收窄递归合成数据；协作 Wasserstein 验证有助于保持多样性](/papers/model-collapse/teaser.webp)

## 方法

作者在高斯模型下分析了反复保留得分最高的 $\alpha$ 比例样本如何导致生成分布的方差收缩。随后，研究借助 [[Wasserstein_Geometry|Wasserstein 几何]]，在各方保留原始观测的条件下构建覆盖面更广的参照。

两种方案的差别在于如何汇集各地的信息。

- **方案一采用协作测地插值。** 沿合成分布与各地真实分布之间的 Wasserstein 测地线构造中间分布。
- **方案二采用协作重心估计。** 各方共同计算 Wasserstein 重心，供多轮评估使用。

两种方法都用 Wasserstein 梯度为样本评分。共同参照能在多大程度上反映目标人群，取决于参与各方的数据覆盖范围。

## 关键启示

- **筛选也可能加快多样性流失。** 实验中，依赖局部偏斜数据的筛选器有时表现得比随机选择更差。
- **后一代模型会继承上一轮筛选的盲点。** 某类有效样本一旦从训练集中消失，下一代模型就更难生成这类样本。
- **样本质量与尾部覆盖需要分别检验。** 即使每张图片看起来都很合理，整批图片仍可能缺少某些类别。
- **谁参与评估会影响结果。** 本地少见的样本在其他机构有记录时，多方参照有助于降低误删风险。

## 结果

作者在 CIFAR-10、STL-10 和 CelebA 上用 DDPM 类模型开展递归图像生成实验，并与随机选择、K-means、CenterMatch 和 CovMatch 比较。当各地数据分布不同或本地参照有偏时，局部筛选的效果可能不及随机选择。两种协作方案在这些实验中更好地保留了样本质量和模式覆盖。

在附录的文本实验中，大语言模型只参考少数主题来筛选文本。未纳入参照的主题在筛选后覆盖率下降，说明文本生成也可能面临类似风险。

## 定位

这项研究聚焦[[Synthetic_Data_and_Model_Collapse|合成数据与模型坍缩]]。在[[Recursive_Synthetic_Data_Training|递归训练]]中，[[Data_Selection|样本选择]]决定下一代模型能从哪些[[Synthetic_Data|合成数据]]中学习。面对[[Data_Silos|数据孤岛]]，[[Collaborative_Evaluation|协作评估]]可以检验某一机构的判断在其他机构是否同样成立。流失的样本可能恰好代表原本就很少出现的语言、文化或机构。
