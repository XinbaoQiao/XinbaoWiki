---
type: 研究概览
title: 研究
description: 乔鑫宝研究设备如何协同学习、训练数据如何塑造模型，以及怎样判断模型的预测是否可靠。
tags:
  - zh
  - research
  - overview
  - 研究概览
timestamp: '2026-06-13T20:46:02+08:00'
modified: '2026-12-26T13:47:48.088Z'
content_hash: 'sha256:1db3097419ca6ba2a2c587efbb3f3afb2469f066fab8978cdf0a0e31cff0891d'
reviewed_at: '2026-12-26T13:47:49.947Z'
review_due: '2027-03-26'
name: 研究
language: zh
summary: 乔鑫宝研究设备如何协同学习、训练数据如何塑造模型，以及怎样判断模型的预测是否可靠。
occupation: 研究概览
research_guide:
  areas:
    - slug: AI_and_Networks
      label: AI 与网络
      question: 设备之间应该交换什么？
      overview: 网络决定了哪些设备能够交换信息、多久交换一次，以及每次通信的代价。反过来，利用流量变化预测需求，也能帮助网络分配有限的带宽。
      topics:
        - Distributed_Learning
        - Collaborative_Evaluation
        - Distributed_Wasserstein_Barycenter
      initial: Collaborative_Evaluation
    - slug: Data_Centric_Machine_Learning
      label: 以数据为中心的机器学习
      question: 哪些样本会改变模型？
      overview: 一条记录可能因为少见而有价值，也可能因此被筛掉，或在训练后被撤回。数据的生成、筛选和删除，决定了模型能学到哪些特征，又会保留多久。
      topics:
        - Synthetic_Data_and_Model_Collapse
        - Data_Selection
        - Machine_Unlearning
      initial: Synthetic_Data_and_Model_Collapse
    - slug: Trustworthy_AI
      label: 可信 AI
      question: 什么样的判断值得信赖？
      overview: >-
        平均准确率可能掩盖某个群体承担的错误，一段貌似合理的解释也可能让模型放弃正确答案。改变证据或测试人群，观察判断如何随之变化，才能看清模型在哪些条件下可靠。
      topics:
        - LLM_Reliability
        - Fairness_and_Robustness
      initial: LLM_Reliability
  initial: Collaborative_Evaluation
  topics:
    Distributed_Learning:
      label: 分布式学习
      question: 设备只能和邻居通信，如何利用远处的信息？
      steps:
        - image: Distributed_Learning
          title: 各自观察
          text: 每个节点只掌握一部分数据。
        - image: AI_and_Networks
          title: 交换估计
          text: 把局部更新发给相邻节点。
        - image: Distributed_Wasserstein_Barycenter
          title: 核对分歧
          text: 平均值准确，单个节点仍可能有偏差。
      papers:
        - Decentralized_Free_Support_Wasserstein_Barycenter
    Collaborative_Evaluation:
      label: 协作评估
      question: 本地没见过的鱼，应该筛掉吗？
      steps:
        - image: Collaborative_Evaluation
          title: 同一条鱼，不同海域
          text: 假设模型生成了一条鱼，它在本地少见，在别处却很常见。
        - image: Data_Selection
          title: 只凭本地经验筛选
          text: 只看本地记录，筛选器可能把陌生的鱼误判为生成错误。
        - image: Synthetic_Data_and_Model_Collapse
          title: 反复筛选的后果
          text: 如果每轮都把它筛掉，模型就越来越难生成这类鱼。
      comparison:
        labels:
          - 只看本地记录
          - 参考多方记录
        steps:
          - image: Distributed_Wasserstein_Barycenter
            title: 参考其他海域
            text: 其他海域有这类鱼的记录，汇总后的分布能反映这一点。
          - image: Data_Selection
            title: 重新评估样本
            text: 多方参照能降低误删风险，单条样本是否真实仍需核查。
      related: Data_Selection
      papers:
        - When_Sample_Selection_Bias_Precipitates_Model_Collapse
    Distributed_Wasserstein_Barycenter:
      label: 分布式重心计算
      question: 原始数据留在各地，怎样得到共同参照？
      steps:
        - image: Distributed_Learning
          title: 分散的数据
          text: 各地观测的分布形状不同。
        - image: AI_and_Networks
          title: 邻居之间通信
          text: 各节点交换一组代表点的位置。
        - image: Distributed_Wasserstein_Barycenter
          title: 共同估计重心
          text: 点的位置随各地分布调整，权重保持不变。
      papers:
        - Decentralized_Free_Support_Wasserstein_Barycenter
    Synthetic_Data_and_Model_Collapse:
      label: 合成数据
      question: 生成的数据再用于训练，哪些特征容易消失？
      steps:
        - image: Data_Centric_Machine_Learning
          title: 初始数据
          text: 有些特征原本就很少出现。
        - image: Data_Selection
          title: 挑选下一代样本
          text: 筛选器更偏爱常见特征。
        - image: Synthetic_Data_and_Model_Collapse
          title: 训练下一代模型
          text: 少见特征被再次生成的机会随之减少。
      papers:
        - When_Sample_Selection_Bias_Precipitates_Model_Collapse
    Data_Selection:
      label: 样本选择与加权
      question: 除了保留或删除，还能怎样处理一条记录？
      steps:
        - image: Data_Selection
          title: 选择样本
          text: 剔除异常样本时，容易误删少见的有效记录。
        - image: Data_Centric_Machine_Learning
          title: 调整权重
          text: 样本可以保留，训练时的影响可以减弱。
        - image: Trustworthy_AI
          title: 检验影响
          text: 不同群体的误差和整体表现各有什么变化？
      related: Collaborative_Evaluation
      papers:
        - When_Sample_Selection_Bias_Precipitates_Model_Collapse
        - Soft_Weighted_Machine_Unlearning
    Machine_Unlearning:
      label: 机器遗忘
      question: 删除训练记录后，模型还记得它吗？
      steps:
        - image: Data_Centric_Machine_Learning
          title: 识别影响
          text: 一条记录可能已改变模型参数。
        - image: Machine_Unlearning
          title: 更新模型
          text: 删除原始记录后，还要处理它留下的影响。
        - image: Trustworthy_AI
          title: 验证遗忘效果
          text: 与从未使用这条记录训练的模型比较。
      papers:
        - DynFrs
        - Hessian_Free_Online_Certified_Unlearning
        - Soft_Weighted_Machine_Unlearning
    LLM_Reliability:
      label: 语言模型可靠性
      question: 什么证据足以让语言模型改变判断？
      steps:
        - image: LLM_Reliability
          title: 噪声中有规律吗？
          text: 随机散落的星点看起来像一只鸟。模型会据此推断出并不存在的联系吗？
        - image: Trustworthy_AI
          title: 该听取同伴的建议吗？
          text: 听取建议后，模型改正了多少错误，又放弃了多少原本正确的答案？
      parallel: true
      papers:
        - >-
          Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models
        - EviCon
    Fairness_and_Robustness:
      label: 公平性与鲁棒性
      question: 平均准确率相同，风险也相同吗？
      parallel: true
      steps:
        - image: Fairness_and_Robustness
          title: 按群体比较
          text: 哪些群体更容易被误拒？既要比较出错的频率，也要区分错误的类型。
        - image: Data_Selection
          title: 改变测试条件
          text: 当部分标签出错，或新样本的分布发生变化时，哪些预测仍然稳定？
      papers:
        - Soft_Weighted_Machine_Unlearning
  papers:
    When_Sample_Selection_Bias_Precipitates_Model_Collapse:
      label: 局部筛选如何加剧模型坍缩
      text: 当真实参考样本有限时，筛选器可能反复拒绝有效的少数样本。论文比较了仅依赖本地数据和引入多方参考分布时的训练结果。
    Decentralized_Free_Support_Wasserstein_Barycenter:
      label: 相邻设备怎样估计共同分布
      text: 各节点通过邻居交换位置估计。网络平均值已接近目标时，单个节点仍可能存在偏差。固定通信轮数下的分歧上界不能保证达到驻点。
    DynFrs:
      label: 随机森林中的延迟更新
      text: DynFrs 标记受删除影响的部分，把一些重新计算推迟到预测真正需要这些结果时。
    Hessian_Free_Online_Certified_Unlearning:
      label: 连续删除请求的认证
      text: 研究复用训练过程中保留的统计信息，处理陆续到来的删除请求，避免显式求逆完整的 Hessian 矩阵。
    Soft_Weighted_Machine_Unlearning:
      label: 样本权重与公平性、鲁棒性
      text: 降低权重可以减弱某些样本的作用。论文衡量这种调整对公平性、鲁棒性和模型效用的影响。降低权重本身不构成删除证明。
    Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models:
      label: 从噪声中推断关系
      text: 研究通过三项心理学任务，比较人类与大语言模型在随机、无关或证据不足的条件下推断关联的倾向。
    EviCon:
      label: 同伴建议何时会误导模型
      text: 模型听取建议后可能改对，也可能把正确答案改错。两组模型即使最终一致率相同，这两类变化的比例也可能不同。
show_summary: false
translation_of: Research
---
乔鑫宝研究设备如何协同学习、训练数据如何塑造模型，以及怎样判断模型的预测是否可靠。

## 研究方向

1. **[[AI_and_Networks|AI 与网络]]** 通信受限时，设备如何[[Distributed_Learning|协同学习]]、[[Collaborative_Evaluation|共同评估证据]]、[[Distributed_Wasserstein_Barycenter|估计共享分布]]？
2. **[[Data_Centric_Machine_Learning|以数据为中心的机器学习]]** 从[[Synthetic_Data_and_Model_Collapse|生成数据]]、[[Data_Selection|选择样本与调整权重]]到[[Machine_Unlearning|消除指定记录的影响]]，哪些决策会改变训练结果？
3. **[[Trustworthy_AI|可信 AI]]** 哪些证据足以支持[[LLM_Reliability|语言模型的回答]]？模型在[[Fairness_and_Robustness|不同群体和环境]]下的表现是否稳定？

[[Projects|研究项目]] · [[Publications|按年份浏览论文]]
