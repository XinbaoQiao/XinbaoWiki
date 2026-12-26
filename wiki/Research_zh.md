---
type: 研究概览
title: 研究
description: 数据分散在不同参与方手中时，如何选择训练样本、共同评估模型并消除特定数据的影响。
tags:
  - zh
  - research
  - overview
  - 研究概览
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-26T08:05:23.018Z'
content_hash: 'sha256:82aa66fc29c1c1dbb3bcb739bde0096d48233231191a0f04c9f0ab4ab67b203a'
reviewed_at: '2026-12-26T08:05:46.355Z'
review_due: '2027-03-26'
name: 研究
language: zh
summary: 数据分散在不同参与方手中时，如何选择训练样本、共同评估模型并消除特定数据的影响。
occupation: 研究概览
show_summary: false
translation_of: Research
---
当每一方都只能看到一部分数据时，彼此需要交换哪些信息，才能共同作出可靠判断？这个问题贯穿乔鑫宝在[[Data_Centric_Machine_Learning|以数据为中心的机器学习]]和[[AI_and_Networks|AI 与网络]]两个方向上的研究。

## 研究主线

从选入训练集到收到删除请求，同一个样本会带来三个问题。

1. **[[Synthetic_Data_and_Model_Collapse|数据获取]]** 验证器如何区分罕见的真实现象和合成数据中的错误？
2. **[[AI_and_Networks|数据使用]]** 各方保留原始数据、只能交换少量信息时，能从彼此的数据中学到什么？
3. **[[Machine_Unlearning|数据删除]]** 一方撤回样本后，已训练的模型需要更新哪些部分？

## AI 与网络

乔鑫宝在香港中文大学的博士研究涉及去中心化学习、数据剪枝和协作评估。例如，各方可以通过计算[[Distributed_Wasserstein_Barycenter|分布式 Wasserstein 重心]]，在本地保留原始记录的同时，共同建立一个用于比较样本的参考分布。

[[Decentralized_Free_Support_Wasserstein_Barycenter|Decentralized Free-Support Wasserstein Barycenter]]（ICLR 2027）区分了两个目标。即使各节点的估计仍有差异，网络平均值也可能已经较好地代表各方数据。论文实验发现，继续通信往往能缩小节点间的差异，而平均估计的质量变化较小。

## 机器遗忘

收到删除请求后，模型需要消除指定样本的影响。[[Influence_Functions|影响函数]]可以估计样本对模型的作用，[[Certified_Data_Removal|认证数据删除]]则要求为删除效果提供可验证的保证。乔鑫宝的[[Machine_Unlearning|机器遗忘]]研究包括[[Hessian_Free_Online_Certified_Unlearning|在线认证遗忘]]、用于随机森林的 [[DynFrs|DynFrs]]，以及通过[[Soft_Weighted_Machine_Unlearning|调整样本权重]]改善公平性与鲁棒性的方法。

## 合成数据

在[[Data_Silos|数据孤岛]]中，本地验证器很少见到的样本仍可能是有效的。若每一轮[[Data_Selection|数据筛选]]都排除这些样本，用[[Synthetic_Data_and_Model_Collapse|合成数据]]训练的模型就可能逐渐失去生成它们的能力。[[When_Sample_Selection_Bias_Precipitates_Model_Collapse|ICML 2026 的研究]]分析了这种[[Sample_Selection_Bias|选择偏差]]如何加剧[[Model_Collapse|模型坍缩]]。

## 大语言模型可靠性

[[LLM_Reliability|大语言模型可靠性]] 研究模型回答能否获得充分证据支持。获 NeurIPS 2026 录用的[[Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models|《Illusory Pattern Perception Drives Spurious Inference in Large Language Models》]]通过三个心理任务比较大语言模型与人类的错觉模式感知。

[[EviCon|EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems]]（ICLR 2027）进一步考察同伴意见的影响。愿意接受正确建议的模型，也可能跟随同伴犯错。分别统计这两类改答，可以看出单一的一致率掩盖了哪些得失。

## 以数据为中心的机器学习与可信 AI

[[Data_Centric_Machine_Learning|以数据为中心的机器学习]]涵盖数据选择、估值、过滤和评估。[[Trustworthy_AI|可信 AI]] 连接机器遗忘、公平性、鲁棒性、隐私、安全、可解释性和可靠性。

## 几何与分布式学习

[[Wasserstein_Geometry|Wasserstein 几何]]、[[Distributed_Wasserstein_Barycenter|分布式 Wasserstein barycenter]] 与 [[Distributed_Learning|分布式学习]] 为协作评估、最优传输代理、去中心化数据访问，以及网络化 AI 系统中的分布参考提供工具。
