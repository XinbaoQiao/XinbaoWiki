---
type: 项目概览
title: 研究项目
description: 分布式估计、合成数据验证、训练数据的删除与重加权、语言模型判断。
tags:
  - zh
  - project
  - overview
  - 项目概览
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-27T11:36:31.725Z'
content_hash: 'sha256:a61e439e9cc7f6a04ba72bbf0ee18e86229f8b547336d1769a5f3b377203366e'
reviewed_at: '2026-12-27T11:37:02.924Z'
review_due: '2027-03-27'
name: 研究项目
language: zh
summary: 分布式估计、合成数据验证、训练数据的删除与重加权、语言模型判断。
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
[[Xinbao_Qiao|乔鑫宝]]与合作者研究网络中的分布估计、合成数据验证、训练数据的删除与重加权，以及语言模型判断的可靠性。

## 去中心化 Wasserstein 重心估计

自 2024 年起，他研究通信在网络化学习中的作用。各站点在本地保留原始观测，与邻居交换代表点的位置，共同估计一个[[Distributed_Wasserstein_Barycenter|参考分布]]。研究分别衡量全网平均估计的准确性与各节点估计的一致性。 [GitHub 代码](https://github.com/XinbaoQiao/Decentralized-Free-Support-Wasserstein-Barycenter)

| 论文 | 会议 |
| --- | --- |
| [[Decentralized_Free_Support_Wasserstein_Barycenter|Decentralized Free-Support Wasserstein Barycenter]] | [ICLR 2027](https://iclr.cc/Conferences/2027)，2027年4月26日至30日，美国加州旧金山。 |

## 递归训练中的合成数据验证

2025 年至 2026 年，团队研究跨机构的合成数据验证。一批[[Synthetic_Data_and_Model_Collapse|合成样本]]被选入训练集后，筛选的影响可能延续好几代。研究比较仅凭本地记录筛选和[[Collaborative_Evaluation|多方协作验证]]两种做法，追踪哪些少见但有效的样本得以保留。

| 论文 | 会议 |
| --- | --- |
| [[When_Sample_Selection_Bias_Precipitates_Model_Collapse|When Sample Selection Bias Precipitates Model Collapse]] | [ICML 2026](https://icml.cc/Conferences/2026)，2026年7月6日至11日，韩国首尔。 |

## 训练数据的删除与重加权

2023 年至 2026 年，他研究训练样本对模型的影响及其调整方法。在线认证遗忘和随机森林的局部更新都能减少处理连续[[Machine_Unlearning|删除请求]]所需的重复计算。软加权遗忘通过调节样本权重，尝试改善模型的[[Fairness_and_Robustness|公平性或鲁棒性]]。优化时设定的上限只约束预计的性能损失，实际变化还需用未参与训练的数据检验。

| 论文 | 会议 |
| --- | --- |
| [[Soft_Weighted_Machine_Unlearning|Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness]] | [AAAI 2026](https://aaai.org/conference/aaai/aaai-26/)，2026年1月20日至27日，新加坡。 |
| [[Hessian_Free_Online_Certified_Unlearning|Hessian-Free Online Certified Unlearning]] | [ICLR 2025](https://iclr.cc/Conferences/2025)，2025年4月24日至28日，新加坡。 |
| [[DynFrs|DynFrs: An Efficient Framework for Machine Unlearning in Random Forest]] | [ICLR 2025](https://iclr.cc/Conferences/2025)，2025年4月24日至28日，新加坡。 |

## 语言模型的证据利用与判断

[[LLM_Reliability|语言模型可靠性]]项目分别考察初次判断和后续改判。第一项研究固定正面报道的比例，改变各群体出现的次数。第二项研究改变同伴建议所附的依据，分别统计模型改正错误和放弃正确答案的频率。

| 论文 | 会议 |
| --- | --- |
| [[EviCon|EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems]] | [ICLR 2027](https://iclr.cc/Conferences/2027)，2027年4月26日至30日，美国加州旧金山。 |
| [[Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models|Illusory Pattern Perception Drives Spurious Inference in Large Language Models]] | [NeurIPS 2026](https://neurips.cc/Conferences/2026)，2026年12月6日至12日，澳大利亚悉尼（主会场）。 |
