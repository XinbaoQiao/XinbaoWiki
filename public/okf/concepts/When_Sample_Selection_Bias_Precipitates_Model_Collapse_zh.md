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
modified: '2026-12-26T12:06:57.944Z'
content_hash: 'sha256:6c20c944a92c6d1c7809bfc3d3f394bf879d4881a2d6578518492e021af50f2b'
reviewed_at: '2026-12-26T12:07:08.287Z'
review_due: '2027-12-26'
language: zh
aliases:
  - 样本选择偏差何以促成模型坍缩
lifecycle:
  status: confirmed
  confidence: 0.95
  review: on venue/status change
  retention: long-lived semantic memory
  reviewedAt: '2026-12-26T12:07:08.287Z'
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
本地数据有限时，验证器可能把少见却有效的合成样本当成错误。经过多轮训练，这种[样本选择偏差](./Sample_Selection_Bias_zh.md)可能加速[模型坍缩](./Model_Collapse_zh.md)。论文探讨各方如何借助 [Wasserstein 几何](./Wasserstein_Geometry_zh.md)共同构建更广泛的评估依据，同时把原始数据留在本地。

**[乔鑫宝](./Qiao_Xinbao_zh.md)**、杜相龙、刘巍、张婧琦、麦佩华、张萌、庞严合著的论文获 ICML 2026 录用。

![When Sample Selection Bias Precipitates Model Collapse ICML 2026 poster](/papers/model-collapse/poster.webp)

## 概述

论文研究递归合成数据训练中的 [模型坍缩](./Model_Collapse_zh.md)。已有工作常把数据选择视为稳定工具：验证器过滤生成样本，只让高质量合成数据进入下一轮训练。本文反过来把验证器本身作为分析对象。当验证器只看到目标分布中小规模、碎片化且有偏的局部切片时，选择过程可能反复保留接近本地参考分布的样本，却删除目标分布中下一轮训练仍需保留的尾部模式。

论文关注参考数据有限且分散于不同机构的场景。医疗联合体、银行或专有机构可能因为原始数据不能汇集，只能使用自身有限参考数据评估合成样本。选择因此变成一种确认偏差机制：接近本地视角的样本被保留，而稀有但有效的模式被剪掉。低资源社区对此尤其脆弱：尾部区域在合成数据增强开始前就已经代表不足，本地过滤会把数据稀缺放大为持续性的覆盖损失。

![局部选择偏差会收窄递归合成数据；协作 Wasserstein 验证有助于保持多样性](/papers/model-collapse/teaser.webp)

## 方法

论文首先在 Gaussian 建模下形式化有偏 top-$\alpha$ 选择，并把它与递归代际中的方差坍缩联系起来。随后提出协作评估方法，用多方计算的分布代理替代单个本地验证器，并且不交换原始数据。方法上的转变是：从单个低资源孤岛判断样本质量，转向评估合成池与全局目标代理分布的拟合程度。

论文描述了两个方案：

- **Scheme I**：协作测地插值，在合成分布与本地真实分布之间的 Wasserstein 测地线 上构造代理测度；
- **Scheme II**：协作 Wasserstein barycenter 估计，为集体参考分布计算可复用的 barycenter 代理。

两个方案都使用基于 Wasserstein 梯度的样本评分，使评估依据涵盖多方分布信息。

## 关键启示

- **数据筛选并不天然保护模型。** 参考数据有限的验证器可能保留熟悉的样本，却误删稀有但有效的模式。
- **选择过程会影响后续生成。** 反复过滤改变了下一轮训练可用的数据，并可能放大已有偏差。
- **协作评估能够扩展分布参考。** Wasserstein 代理结合多方信息，无需交换各方的原始样本。
- **尾部覆盖尤其需要关注。** 对低资源或代表不足的领域，本地过滤可能使有限的覆盖进一步退化为持续的多样性损失。

## 结果

手稿报告了 CIFAR-10、STL-10 和 CelebA 上的 DDPM 风格递归图像生成实验。基线包括 Random selection、K-means、CenterMatch 和 CovMatch。在非 IID 或本地偏斜参考下，本地选择基线可能落后于随机选择；协作方案则能更好保持样本质量和模式覆盖。

当真实数据覆盖稀缺或碎片化时，尾部模式本来就难以观测；本地参考选择会把稀有但有效的样本误认为低质量生成，从而系统性压制目标分布中代表不足的区域。附录中的 topic-local LLM 验证实验从语义角度支持了同一机制：用狭窄本地主题进行过滤，可能削弱 held-out 主题覆盖，而不是保护它。

## 定位

该工作属于 [合成数据](./Synthetic_Data_and_Model_Collapse_zh.md)、[合成数据（概念）](./Synthetic_Data_zh.md)、[递归合成数据训练](./Recursive_Synthetic_Data_Training_zh.md)、[数据选择](./Data_Selection_zh.md)、[样本选择偏差](./Sample_Selection_Bias_zh.md)、[数据孤岛](./Data_Silos_zh.md)、[协作评估](./Collaborative_Evaluation_zh.md) 和 [Wasserstein 几何](./Wasserstein_Geometry_zh.md)。它与乔鑫宝的机器遗忘研究分别关注数据生命周期的不同阶段：训练前的选择与验证，以及训练后的数据删除。对低资源场景的研究也揭示了模型坍缩的社会影响：分布尾部损失可能对应文化、语言或机构中代表不足内容的消失。
