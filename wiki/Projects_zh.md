---
type: 项目概览
title: 研究项目
description: 研究项目包括跨节点计算共享分布、更新已训练的模型，以及检验同伴意见对语言模型判断的影响。
tags:
  - zh
  - project
  - overview
  - 项目概览
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-26T12:02:04.276Z'
content_hash: 'sha256:4facfdcf9e19b76c6791372c6fb6a5b66285dd43e3254f21a119fc87d3ba2765'
reviewed_at: '2026-12-26T12:02:47.133Z'
review_due: '2027-03-26'
name: 研究项目
language: zh
summary: 研究项目包括跨节点计算共享分布、更新已训练的模型，以及检验同伴意见对语言模型判断的影响。
occupation: 项目概览
show_summary: false
translation_of: Projects
---
多收到一条邻居的消息，少用一条训练记录，或是读到另一个模型的解释，模型的判断会怎样变化？乔鑫宝与合作者从以下几个问题入手。

## 分布式 Wasserstein 重心

每个站点只能访问自己的观测。怎样找到一组也能代表其他站点的点？在[[Decentralized_Free_Support_Wasserstein_Barycenter|去中心化自由支撑 Wasserstein 重心]]研究中，相邻节点交换更新后的点的位置。实验分别衡量网络平均估计的质量和各节点之间的一致程度。

[[Distributed_Wasserstein_Barycenter|参考分布的计算方法]] · [GitHub 代码](https://github.com/XinbaoQiao/Decentralized-Free-Support-Wasserstein-Barycenter)

## 合成数据验证

筛选器有时会把陌生但有效的样本丢掉。[[When_Sample_Selection_Bias_Precipitates_Model_Collapse|样本选择偏差何以促成模型坍缩]]追踪了这种选择在连续几代模型中造成的影响，比较了仅凭本地数据验证和[[Collaborative_Evaluation|多方协作评估]]两种情形。

## 机器遗忘

不同训练过程留下的样本影响各不相同。三项工作分别考察了训练结束后可以怎样修改模型。

- [[Hessian_Free_Online_Certified_Unlearning|无 Hessian 在线认证遗忘]]利用训练轨迹中的信息，逐次处理到来的删除请求。
- [[DynFrs]] 更新随机森林，把部分重新计算推迟到预测需要时再执行。
- [[Soft_Weighted_Machine_Unlearning|超越二元擦除]]连续调整样本权重，考察模型效用、公平性和鲁棒性之间的取舍。

## 语言模型判断的依据

[[Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models|错觉模式感知研究]]考察模型是否会从偶然出现的现象中推断出关联。[[EviCon]] 则让另一个模型提供建议，分别记录建议何时纠正了错误，何时又让模型放弃了正确答案。两项研究共同关注[[LLM_Reliability|回答背后的证据是否充分]]。

[[Research|研究方向]] · [[Publications|论文与资源]]
