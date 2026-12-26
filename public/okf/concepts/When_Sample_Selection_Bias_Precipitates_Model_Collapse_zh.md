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
language: zh
aliases:
  - 样本选择偏差何以促成模型坍缩
lifecycle:
  status: confirmed
  confidence: 0.95
  review: on venue/status change
  retention: long-lived semantic memory
  reviewedAt: '2026-12-26T13:35:40.380Z'
  reviewDue: '2027-12-26'
  pendingReview: false
  overdue: false
retrieval:
  document_id: 'wiki:When_Sample_Selection_Bias_Precipitates_Model_Collapse_zh'
  chunking: markdown-heading-v1
source_ids:
  - src-03bf1b2f9af65762
  - src-4144e3776ac496d0
  - src-766234e11681dad2
  - src-94b169d5c233e588
source_path: wiki/When_Sample_Selection_Bias_Precipitates_Model_Collapse_zh.md
---
筛选过的合成样本看起来可能更一致，下一代模型能生成的样本却可能更单一。真实参照有限时，筛选器容易反复排除少见却有效的样本。作者研究这种[选择偏差](./Sample_Selection_Bias_zh.md)如何加速[模型坍缩](./Model_Collapse_zh.md)，并检验多方共同提供参照能否缓解这一问题。

**[乔鑫宝](./Qiao_Xinbao_zh.md)**、杜相龙、刘巍、张婧琦、麦佩华、张萌、庞严合著的论文获 ICML 2026 录用。

![When Sample Selection Bias Precipitates Model Collapse ICML 2026 poster](/papers/model-collapse/poster.webp)

## 概述

在递归训练中，每一代模型都为下一代生成训练样本。偶尔筛掉一条记录只改变当前批次。每一轮都偏爱熟悉的样本，就可能改变后续模型能学到哪些特征。

以医院为例，一家医院用自己的病历评估合成图像，在当地少见的病症可能在别处很常见。各家医院无法汇集原始记录时，低分可能只说明本地经验有限。原本就缺少样本的人群更容易在多轮筛选中逐渐消失。

![局部选择偏差会收窄递归合成数据；协作 Wasserstein 验证有助于保持多样性](/papers/model-collapse/teaser.webp)

## 方法

作者在高斯模型下分析了反复保留得分最高的 $\alpha$ 比例样本如何导致生成分布的方差收缩。随后，研究借助 [Wasserstein 几何](./Wasserstein_Geometry_zh.md)，在各方保留原始观测的条件下构建覆盖面更广的参照。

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

这项研究聚焦[合成数据与模型坍缩](./Synthetic_Data_and_Model_Collapse_zh.md)。在[递归训练](./Recursive_Synthetic_Data_Training_zh.md)中，[样本选择](./Data_Selection_zh.md)决定下一代模型能从哪些[合成数据](./Synthetic_Data_zh.md)中学习。面对[数据孤岛](./Data_Silos_zh.md)，[协作评估](./Collaborative_Evaluation_zh.md)可以检验某一机构的判断在其他机构是否同样成立。流失的样本可能恰好代表原本就很少出现的语言、文化或机构。
