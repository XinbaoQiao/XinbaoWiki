---
type: 研究概念
title: 可解释性
description: 理解模型行为及训练数据的影响。
tags:
  - zh
  - research
  - concept
  - 研究概念
  - llm
timestamp: '2026-05-05T23:25:14+08:00'
modified: '2026-12-27T11:36:31.714Z'
content_hash: 'sha256:a0c079191dd284a383ffc17f6e72c99e26307f632880500dba3543065b924dc8'
reviewed_at: '2026-12-27T11:37:02.924Z'
review_due: '2027-06-25'
name: 可解释性
language: zh
summary: 理解模型行为及训练数据的影响。
occupation: 研究概念
research_parent: Trustworthy_AI_zh
show_summary: false
translation_of: Interpretability
---
**可解释性** 指帮助人理解模型为何产生某种行为的方法。[[Xinbao_Qiao|乔鑫宝]]研究如何从模型的预测错误追溯到影响预测的训练样本。

## 训练数据归因

训练数据归因把一次预测与影响它的训练样本关联起来。研究者可以据此在评估[[Trustworthy_AI|模型可靠性]]时追查反复出错的原因，也可以在[[Data_Centric_Machine_Learning|以数据为中心的机器学习]]中调整训练集。

## 训练数据变动与归因验证

改变一条训练记录的权重，再比较预测的实际变化与[[Influence_Functions|影响函数]]的估计值，可以检验归因结果。他参与的[[Hessian_Free_Online_Certified_Unlearning|认证删除]]和[[Soft_Weighted_Machine_Unlearning|样本重加权]]研究分别考察了这类干预对模型参数或预测结果的影响。

在另一项关于[[Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models|错觉模式感知]]的研究中，作者使用稀疏自编码器识别了与错误推断相关的模型内部特征。研究者在三个模型中干预了一组特征。干预后，三个模型都更常选择描述次数较少的社群。这个实验检验了整组特征的作用，尚不能区分每个特征的贡献。
