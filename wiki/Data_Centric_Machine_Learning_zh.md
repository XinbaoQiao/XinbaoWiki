---
type: 研究方向
title: 以数据为中心的机器学习
description: 数据获取、使用与删除对模型行为的影响。
tags:
  - zh
  - research
  - area
  - 研究方向
timestamp: '2026-05-27T17:56:27+08:00'
modified: '2026-12-26T18:35:33.644Z'
content_hash: 'sha256:8437e037e8cff76aff7f3b5f97ae964d4c1da780b097bc45ffbd4997a4648321'
reviewed_at: '2026-12-26T18:35:35.098Z'
review_due: '2027-06-24'
name: 以数据为中心的机器学习
language: zh
summary: 数据获取、使用与删除对模型行为的影响。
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
**以数据为中心的机器学习**研究训练数据的选择和处理对模型表现的影响。乔鑫宝的研究涵盖数据获取、数据使用和数据删除三个阶段。

## 数据获取

乔鑫宝研究[[Synthetic_Data|合成数据生成]]对数据质量、隐私和模型泛化能力的影响。本地验证者能判断一个新样本与已有记录有多相似，却未必见过足够多的罕见情形。通过[[Collaborative_Evaluation|协作评估]]，各方可以参考其他参与者的观测，区分陌生的样本和错误的样本。反复误删罕见样本可能使后续训练集的覆盖范围逐渐缩小，加剧[[Synthetic_Data_and_Model_Collapse|模型坍缩]]。

## 数据使用

乔鑫宝研究数据建模、协同优化和学习系统设计。[[Data_Selection|样本选择与加权]]决定了哪些记录参与训练以及各自的相对贡献。数据保存在不同设备上时，参与方还要根据[[AI_and_Networks|网络条件]]决定交换的信息和更新的频率。

## 数据删除

乔鑫宝研究[[Machine_Unlearning|机器遗忘]]的更新成本和删除保证。从存储系统删除一条记录，模型的参数并不会随之改变。他在认证删除和随机森林两项工作中考察了消除样本影响所需的模型更新。软加权遗忘则研究部分保留样本影响对公平性或鲁棒性的作用。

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
