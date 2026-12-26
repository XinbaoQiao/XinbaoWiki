---
type: 研究专题
title: 可信 AI
description: 如何检验数据删除的效果、群体间的误差差异和其他模型的建议对判断的影响。
tags:
  - zh
  - research
  - topic
  - 研究专题
timestamp: '2026-05-05T23:25:14+08:00'
modified: '2026-12-26T12:02:04.299Z'
content_hash: 'sha256:89de5b90835c13aa04a0c843bea507e6be2dbfa9291c79d949a3c143e87532d1'
reviewed_at: '2026-12-26T12:02:47.133Z'
review_due: '2027-06-24'
name: 可信 AI
language: zh
summary: 如何检验数据删除的效果、群体间的误差差异和其他模型的建议对判断的影响。
occupation: 研究专题
image: /topics/trustworthy-ai.webp?v=b961b5591406
image_alt: 放大镜下，金色菱形通过深蓝色连线与周围的青色圆点相连。
image_caption: 审查模型的判断时，需要追溯支撑它的证据。
short_title: 可信 AI
show_summary: false
translation_of: Trustworthy_AI
---
一次模型更新可能没有改变总体准确率，却让某个群体面对更多错误。两个语言模型给出相同答案，可能因为都答对了，也可能因为一个跟着另一个答错了。**可信 AI** 研究怎样通过评估区分这些情况。

## 训练数据与模型更新

平均性能的变化未必能反映哪些群体从中受益。乔鑫宝关于[[Soft_Weighted_Machine_Unlearning|样本重加权]]的研究考察改变单个样本的权重如何影响[[Fairness_and_Robustness|公平性与鲁棒性]]。对于[[Machine_Unlearning|机器遗忘]]，参照对象是从未使用过指定记录的模型。[[Certified_Data_Removal|认证数据删除]]则要说明比较的前提和允许的偏差。

## 回答背后的证据

1. **[[LLM_Reliability|大语言模型可靠性]]** 如果观测完全随机，模型还会看出规律吗？如果另一个模型给出貌似合理却有错误的解释，它能坚持原本正确的答案吗？

[[Interpretability|可解释性]]研究哪些特征或训练样本有助于解释一次预测。改变输入或训练数据后再观察结果，可以检验这种解释。

## 相关研究

- [[Research|研究概览]]
- [[Synthetic_Data_and_Model_Collapse|合成数据与模型坍缩]]
- [[Collaborative_Evaluation|协作评估]]
