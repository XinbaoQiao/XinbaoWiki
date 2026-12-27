---
type: 项目概览
title: 研究项目
description: 乔鑫宝与合作者在分布式学习、合成数据、机器遗忘和语言模型可靠性方面的研究项目。
tags:
  - zh
  - project
  - overview
  - 项目概览
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-27T14:25:16.710Z'
content_hash: 'sha256:4b43fefc69e82a42d123046204e6d848b42a4632376b7e81abf66b8ba057c9d7'
reviewed_at: '2026-12-27T14:25:37.748Z'
review_due: '2027-03-27'
name: 研究项目
language: zh
summary: 乔鑫宝与合作者在分布式学习、合成数据、机器遗忘和语言模型可靠性方面的研究项目。
occupation: 项目概览
research_projects:
  - id: shared-distribution
    problem: Distributed_Wasserstein_Barycenter
    papers:
      - Decentralized_Free_Support_Wasserstein_Barycenter
    label: 分布式估计
    heading: 去中心化 Wasserstein 重心估计
  - id: synthetic-verification
    problem: Synthetic_Data_and_Model_Collapse
    papers:
      - When_Sample_Selection_Bias_Precipitates_Model_Collapse
    label: 合成数据验证
    heading: 递归训练中的合成数据验证
  - id: training-records
    problem: Machine_Unlearning
    papers:
      - Hessian_Free_Online_Certified_Unlearning
      - DynFrs
      - Soft_Weighted_Machine_Unlearning
    label: 删除与重加权
    heading: 训练数据的删除与重加权
  - id: model-evidence
    problem: LLM_Reliability
    papers:
      - >-
        Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models
      - EviCon
    label: 语言模型的判断依据
    heading: 语言模型的证据利用与判断
show_summary: false
translation_of: Projects
---
[[Xinbao_Qiao|乔鑫宝]]与合作者研究分布式学习、训练数据的选择与删除，以及语言模型判断的可靠性。

## 去中心化 Wasserstein 重心估计

自 2024 年起，研究团队探索在原始数据分散存储的条件下计算[[Distributed_Wasserstein_Barycenter|Wasserstein 重心]]的方法。团队提出的 ITG 算法通过本地最优传输和邻居通信共同优化支撑点位置。理论分析区分了两个目标，即降低平均运输代价和缩小节点间的估计差异，并刻画了通信轮数对后者的影响。 [GitHub 代码](https://github.com/XinbaoQiao/Decentralized-Free-Support-Wasserstein-Barycenter)

| 论文 | 会议 |
| --- | --- |
| [[Decentralized_Free_Support_Wasserstein_Barycenter|Decentralized Free-Support Wasserstein Barycenter]] | [ICLR 2027](https://iclr.cc/Conferences/2027)，2027年4月26日至30日，美国加州旧金山。 |

## 递归训练中的合成数据验证

2025 年至 2026 年，团队研究了筛选偏差在[[Synthetic_Data_and_Model_Collapse|合成数据递归训练]]中的累积效应。团队在高斯模型下分析了有偏筛选导致多样性衰减的条件，并提出利用多个站点的分布构建[[Collaborative_Evaluation|共同参考分布]]。在各站点类别比例不同的图像实验中，这种方法缓解了局部筛选造成的多样性流失。

| 论文 | 会议 |
| --- | --- |
| [[When_Sample_Selection_Bias_Precipitates_Model_Collapse|When Sample Selection Bias Precipitates Model Collapse]] | [ICML 2026](https://icml.cc/Conferences/2026)，2026年7月6日至11日，韩国首尔。 |

## 训练数据的删除与重加权

2023 年至 2026 年，团队研究了两类模型更新方法。针对[[Machine_Unlearning|指定样本的删除]]，团队利用训练轨迹预计算参数修正量，实现在线认证遗忘，并为随机森林设计了按需重建子树的精确遗忘算法。针对[[Fairness_and_Robustness|公平性或对抗鲁棒性]]，团队将样本权重作为连续变量，在预估效用损失的约束下求解最优权重。

| 论文 | 会议 |
| --- | --- |
| [[Soft_Weighted_Machine_Unlearning|Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness]] | [AAAI 2026](https://aaai.org/conference/aaai/aaai-26/)，2026年1月20日至27日，新加坡。 |
| [[Hessian_Free_Online_Certified_Unlearning|Hessian-Free Online Certified Unlearning]] | [ICLR 2025](https://iclr.cc/Conferences/2025)，2025年4月24日至28日，新加坡。 |
| [[DynFrs|DynFrs: An Efficient Framework for Machine Unlearning in Random Forest]] | [ICLR 2025](https://iclr.cc/Conferences/2025)，2025年4月24日至28日，新加坡。 |

## 语言模型的证据利用与判断

[[LLM_Reliability|语言模型可靠性]]项目研究独立判断中的推断偏差和多智能体协作中的错误传播。团队通过人机对照实验和模型内部特征干预，研究频次差异对关联判断的影响。在多智能体实验中，团队提出 EviCon 框架衡量同伴建议的纠错与误导效应，并设计 ARBITER 方法减少有害从众。

| 论文 | 会议 |
| --- | --- |
| [[EviCon|EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems]] | [ICLR 2027](https://iclr.cc/Conferences/2027)，2027年4月26日至30日，美国加州旧金山。 |
| [[Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models|Illusory Pattern Perception Drives Spurious Inference in Large Language Models]] | [NeurIPS 2026](https://neurips.cc/Conferences/2026)，2026年12月6日至12日，澳大利亚悉尼（主会场）。 |
