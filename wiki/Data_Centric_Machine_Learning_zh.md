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
modified: '2026-12-27T11:45:15.438Z'
content_hash: 'sha256:39cb26921b012b2d63aca1b87a33a077054b2d865ed5d9e8e0ecf6a990b1e41e'
reviewed_at: '2026-12-27T11:45:18.508Z'
review_due: '2027-06-25'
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
**以数据为中心的机器学习**研究训练数据的选择和处理对模型表现的影响。[[Xinbao_Qiao|乔鑫宝]]关注样本如何进入训练集、如何影响预测，以及消除这种影响需要付出的代价。

## 数据获取

真实观测有限时，[[Synthetic_Data|合成数据生成]]技术可以补充训练样本。生成过程和样本质量会影响隐私保护与模型的泛化能力。只参考本地记录的筛选器可能把罕见但有效的样本当成错误。[[Collaborative_Evaluation|多方协作评估]]可以借助其他站点的记录核验这些样本。反复误删罕见样本会缩小后续训练集的覆盖范围，可能引发[[Synthetic_Data_and_Model_Collapse|模型坍缩]]。

## 数据使用

[[Data_Selection|样本选择与加权]]决定哪些记录参与训练，以及每条记录的相对贡献。数据分散在多台设备上时，[[AI_and_Networks|网络条件]]还会限制设备能交换的信息和更新频率。协同学习算法的设计需要考虑这些限制。

## 数据删除

从存储系统删除一条记录后，已训练的模型仍然保留着这条记录的影响。[[Machine_Unlearning|机器遗忘]]研究如何在不重新训练整个模型的情况下消除这种影响。认证删除和随机森林的相关研究考察更新成本与删除保证。软加权遗忘则考察部分保留样本影响对公平性和鲁棒性的作用。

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
