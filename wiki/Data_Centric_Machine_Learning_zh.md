---
type: 研究方向
title: 以数据为中心的机器学习
description: 从合成数据生成到训练数据删除，乔鑫宝研究样本的选择和权重如何改变预测，以及如何消除特定记录的影响。
tags:
  - zh
  - research
  - area
  - 研究方向
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-27T14:27:50.890Z'
content_hash: 'sha256:102bca2b6784986678a0504edcdcc37d1a3b9bffc049ef6e76329237d71a176b'
reviewed_at: '2026-12-27T14:27:55.210Z'
review_due: '2027-06-25'
name: 以数据为中心的机器学习
language: zh
summary: 从合成数据生成到训练数据删除，乔鑫宝研究样本的选择和权重如何改变预测，以及如何消除特定记录的影响。
aliases:
  - Data-Centric Machine Learning
  - 数据全生命周期
  - 数据选择与加权
occupation: 研究方向
image: /topics/data-centric-ml.webp?v=5763eb4c7aaa
image_alt: 放大镜下，青色圆点和橙色三角形之间有一条弯曲的分类边界，金色圆环标出边界上的一个样本。
image_caption: 镜内符号越大，样本权重越高。空心符号代表权重为零的样本。
research_parent: Research_zh
short_title: 以数据为中心的机器学习
show_summary: false
translation_of: Data_Centric_Machine_Learning
---
**以数据为中心的机器学习**研究训练数据的质量、构成及其对模型行为的影响。[[Xinbao_Qiao|乔鑫宝]]的研究涵盖数据获取、使用与删除，重点是识别样本选择带来的偏差，量化单条记录对预测的影响，并在模型训练后调整或消除这种影响。

## 数据获取

[[Synthetic_Data|合成数据生成]]可以补充训练集中稀缺的样本。若筛选器只以本地记录为参照，就可能低估有效但少见的样本。反复使用筛选后的数据训练生成模型，会使这种偏差逐代累积，甚至加速[[Synthetic_Data_and_Model_Collapse|模型坍缩]]。[[Collaborative_Evaluation|多方协作评估]]利用不同站点的观测构建共同参考分布，减轻局部筛选偏差。

## 数据使用

[[Data_Selection|样本选择与加权]]决定每条记录在训练中起多大作用。若删去一条记录能缩小群体间的误差差距，却也降低总体准确率，可以尝试调低它的权重，保留部分有用信息。多方共同训练时，[[AI_and_Networks|设备之间能交换的信息]]也限制了各方对样本价值的判断。

## 数据删除

[[Machine_Unlearning|机器遗忘]]旨在消除指定训练记录对模型的影响，以剔除这些记录后重新训练的模型为参照。DynFrs 通过限制单条记录影响的树数和按需重建子树，实现随机森林的精确遗忘。对于采用梯度法训练的模型，在线认证遗忘利用训练轨迹预计算参数修正量，并根据误差界校准噪声。

## 论文

| 论文 | 会议 |
| --- | --- |
| [[When_Sample_Selection_Bias_Precipitates_Model_Collapse|When Sample Selection Bias Precipitates Model Collapse]] | [ICML 2026](https://icml.cc/Conferences/2026)，2026年7月6日至11日，韩国首尔。 |
| [[Soft_Weighted_Machine_Unlearning|Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness]] | [AAAI 2026](https://aaai.org/conference/aaai/aaai-26/)，2026年1月20日至27日，新加坡。 |
| [[Hessian_Free_Online_Certified_Unlearning|Hessian-Free Online Certified Unlearning]] | [ICLR 2025](https://iclr.cc/Conferences/2025)，2025年4月24日至28日，新加坡。 |
| [[DynFrs|DynFrs: An Efficient Framework for Machine Unlearning in Random Forest]] | [ICLR 2025](https://iclr.cc/Conferences/2025)，2025年4月24日至28日，新加坡。 |

## 参见

- [[Sample_Selection_Bias|样本选择偏差]]
- [[Influence_Functions|影响函数]]
