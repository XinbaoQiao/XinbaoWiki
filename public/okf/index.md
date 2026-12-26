# Xinbaopedia OKF Bundle

This bundle exposes the public Xinbaopedia wiki as Markdown concepts with OKF v0.1-compatible frontmatter.

## Entry Points

- [Manifest](manifest.json) - bundle metadata and maintenance contract.
- [Graph](graph.json) - generated concept graph, backlinks, lifecycle metadata, and quality warnings.
- [Pages](pages.json) - public page catalog for lightweight consumers.
- [Schema](schema.json) - source and maintenance schema contract.
- [Sources](sources.json) - stable source IDs, page associations, and verification state.
- [Quality report](quality-report.json) - source, citation, review, relation, and retrieval coverage.
- [Update log](log.md) - chronological wiki maintenance history.

## Licensing

Original textual content and knowledge-graph metadata in this bundle are available under CC BY 4.0 only to the extent the licensor owns the applicable rights.
Software, protected media, brand assets, and third-party material have different terms. See the [repository licensing policy](https://github.com/XinbaoQiao/XinbaoWiki/blob/main/LICENSING.md).
Recommended attribution: "Xinbao Qiao and Xinbaopedia contributors, Xinbaopedia, https://github.com/XinbaoQiao/XinbaoWiki, CC BY 4.0." Indicate changes.

## Concepts

### Academic advisor

- [Angela Yingjun Zhang](concepts/Angela_Yingjun_Zhang.md) - CUHK Information Engineering professor and doctoral advisor of Xinbao Qiao.
- [Meng Zhang](concepts/Meng_Zhang.md) - Zhejiang University faculty member and master's advisor of Xinbao Qiao.
- [张萌](concepts/Meng_Zhang_zh.md) - 浙江大学教师，乔鑫宝硕士导师。
- [张颖珺](concepts/Angela_Yingjun_Zhang_zh.md) - 香港中文大学信息工程系教授，乔鑫宝博士导师。

### CV summary

- [Curriculum Vitae](concepts/CV.md) - Academic CV summary for Xinbao Qiao.

### CV 摘要

- [简历](concepts/CV_zh.md) - 乔鑫宝的学术简历摘要。

### Education timeline

- [Education](concepts/Education.md) - Xinbao Qiao’s degrees, academic record, and selected coursework.

### Maintenance log

- [Log](concepts/log.md) - Append-only maintenance log for the wiki.

### Model family

- [Random Forest](concepts/Random_Forest.md) - Randomized tree ensembles and their efficient maintenance in DynFrs.

### PhD student

- [Xinbao Qiao](concepts/Xinbao_Qiao.md) - PhD student in Information Engineering at The Chinese University of Hong Kong whose research connects AI and networks with data-centric machine learning.

### Project overview

- [Research projects](concepts/Projects.md) - Research on distributed estimation, verification of generated data, model updates and evidence in language models.

### Public research university

- [Shandong University](concepts/Shandong_University.md) - Xinbao Qiao completed his bachelor’s degree in Communication Engineering at Shandong University in 2022.
- [The Chinese University of Hong Kong](concepts/The_Chinese_University_of_Hong_Kong.md) - Current doctoral institution of Xinbao Qiao.
- [Zhejiang University](concepts/Zhejiang_University.md) - Xinbao Qiao completed his master’s degree in Artificial Intelligence at Zhejiang University in 2025.

### publication

- [Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness](concepts/Soft_Weighted_Machine_Unlearning.md) - AAAI 2026 paper on soft-weighted unlearning for fairness and robustness correction.
- [Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness](concepts/Soft_Weighted_Machine_Unlearning_zh.md) - AAAI 2026 论文，研究用于公平性与鲁棒性修正的软加权机器遗忘。
- [Decentralized Free-Support Wasserstein Barycenter](concepts/Decentralized_Free_Support_Wasserstein_Barycenter.md) - ICLR 2027 paper on learning a shared Wasserstein barycenter through local communication between nodes.
- [Decentralized Free-Support Wasserstein Barycenter](concepts/Decentralized_Free_Support_Wasserstein_Barycenter_zh.md) - ICLR 2027 论文，研究各节点如何通过与邻居通信，共同学习 Wasserstein 重心的支撑点位置。
- [DynFrs: An Efficient Framework for Machine Unlearning in Random Forest](concepts/DynFrs.md) - ICLR 2025 paper on efficient machine unlearning for random forests.
- [DynFrs: An Efficient Framework for Machine Unlearning in Random Forest](concepts/DynFrs_zh.md) - ICLR 2025 论文，研究随机森林中的高效机器遗忘。
- [EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems](concepts/EviCon.md) - ICLR 2027 paper on how the quality of evidence from a peer affects whether a language model corrects a mistake or abandons a correct answer.
- [EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems](concepts/EviCon_zh.md) - ICLR 2027 论文，研究同伴提供的证据如何影响语言模型纠正错误或放弃正确答案的概率。
- [Hessian-Free Online Certified Unlearning](concepts/Hessian_Free_Online_Certified_Unlearning.md) - ICLR 2025 paper on efficient Hessian-free certified machine unlearning.
- [Hessian-Free Online Certified Unlearning](concepts/Hessian_Free_Online_Certified_Unlearning_zh.md) - ICLR 2025 论文，研究无显式 Hessian 求逆的高效认证机器遗忘。
- [Illusory Pattern Perception Drives Spurious Inference in Large Language Models](concepts/Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models.md) - NeurIPS 2026 paper comparing LLM and human illusory pattern perception across three psychological tasks, with sparse autoencoder feature analysis.
- [Illusory Pattern Perception Drives Spurious Inference in Large Language Models](concepts/Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models_zh.md) - NeurIPS 2026 论文，通过三个心理任务比较大语言模型与人类的错觉模式感知，并用稀疏自编码器分析相关特征。
- [When Sample Selection Bias Precipitates Model Collapse](concepts/When_Sample_Selection_Bias_Precipitates_Model_Collapse.md) - ICML 2026 paper on how limited local data can lead a verifier to reject rare but valid examples across generations of training.
- [When Sample Selection Bias Precipitates Model Collapse](concepts/When_Sample_Selection_Bias_Precipitates_Model_Collapse_zh.md) - ICML 2026 论文，研究本地数据有限时，验证器为何会在多轮训练中持续误删罕见但有效的样本。

### Publication list

- [Publications](concepts/Publications.md) - Xinbao Qiao’s papers, with publication details and links to papers and code.

### Research area

- [AI and networks](concepts/AI_and_Networks.md) - How network conditions shape training and evaluation, and how predictions can guide network decisions.
- [Data-centric machine learning](concepts/Data_Centric_Machine_Learning.md) - How generating, selecting and removing examples changes what a model learns.
- [Trustworthy AI](concepts/Trustworthy_AI.md) - Evidence behind model decisions, differences in group errors and stability under changing conditions.

### Research concept

- [Certified Data Removal](concepts/Certified_Data_Removal.md) - Deletion guarantees in machine unlearning.
- [Data Silos](concepts/Data_Silos.md) - Learning and evaluation across institutions with limited data sharing.
- [Influence Functions](concepts/Influence_Functions.md) - Methods for estimating how training examples affect learned models.
- [Interpretability](concepts/Interpretability.md) - Understanding model behavior and the influence of training data.
- [Model Collapse](concepts/Model_Collapse.md) - Distributional degradation during recursive model training.
- [Recursive Synthetic Data Training](concepts/Recursive_Synthetic_Data_Training.md) - Repeated training on data generated by earlier models.
- [Sample Selection Bias](concepts/Sample_Selection_Bias.md) - How data selection can distort the distribution used for learning or evaluation.
- [Wasserstein Geometry](concepts/Wasserstein_Geometry.md) - Wasserstein geometry compares distributions by transport cost and helps track the effects of sample selection bias on model collapse.
- [What is synthetic data?](concepts/Synthetic_Data.md) - Generated data used for training, evaluation, and collaboration.

### Research experience

- [Experience](concepts/Experience.md) - Doctoral research at CUHK, machine unlearning at Zhejiang University, and a research internship at NUSRI-CQ.

### Research institute

- [NUSRI-CQ](concepts/NUSRI_CQ.md) - Research internship institution of Xinbao Qiao.

### Research overview

- [Research](concepts/Research.md) - Xinbao Qiao studies how networks connect learners, how training examples shape models and when their predictions can be trusted.

### Research topic

- [Collaborative Evaluation](concepts/Collaborative_Evaluation.md) - How evaluators with different observations and standards can assess a model, a prediction or a sample together.
- [Data Selection](concepts/Data_Selection.md) - Which records to keep, how much weight each should have and how to detect gaps left by a selection rule.
- [Distributed Learning](concepts/Distributed_Learning.md) - How the placement of data, computation and communication affects what each participant can learn.
- [Distributed Wasserstein barycenters](concepts/Distributed_Wasserstein_Barycenter.md) - How sites with separate observations estimate a common distribution and measure the cost of reaching agreement.
- [Fairness and Robustness](concepts/Fairness_and_Robustness.md) - How to identify unequal error rates across groups and test whether a model remains useful when conditions change.
- [Language model reliability](concepts/LLM_Reliability.md) - How to assess the evidence behind a language model’s answer, its willingness to revise and the limits of benchmark scores.
- [Machine Unlearning](concepts/Machine_Unlearning.md) - How to remove the effect of training records, verify the result and account for work deferred to later predictions.
- [Synthetic data and model collapse](concepts/Synthetic_Data_and_Model_Collapse.md) - How the source, selection and repeated use of generated examples change what later models can reproduce.

### Resource inventory

- [Homepage Portrait Resources](concepts/Old_Homepage_Resources.md) - Portraits and conference images on Xinbao Qiao's homepage.

### Technical skills

- [Skills](concepts/Skills.md) - Programming languages, machine learning frameworks, research tools and language proficiency.

### Wiki index

- [Site index](concepts/index.md) - Research areas, topics and related concepts, with links to projects, papers and academic records.

### Wiki 索引

- [全站索引](concepts/index_zh.md) - 按研究方向浏览专题与相关概念，查找项目、论文和学术经历。

### 公立研究型大学

- [山东大学](concepts/Shandong_University_zh.md) - 乔鑫宝于 2022 年获得山东大学通信工程工学学士学位。
- [浙江大学](concepts/Zhejiang_University_zh.md) - 乔鑫宝于 2025 年获得浙江大学人工智能工学硕士学位。
- [香港中文大学](concepts/The_Chinese_University_of_Hong_Kong_zh.md) - 乔鑫宝当前博士阶段所在机构。

### 博士生

- [乔鑫宝](concepts/Qiao_Xinbao_zh.md) - 香港中文大学信息工程系博士生，研究方向为 AI 与网络、以数据为中心的机器学习。

### 技术技能

- [技能](concepts/Skills_zh.md) - 编程语言、机器学习框架、研究工具与语言能力。

### 教育时间线

- [教育经历](concepts/Education_zh.md) - 乔鑫宝的教育时间线。

### 模型族

- [随机森林](concepts/Random_Forest_zh.md) - 随机化决策树集成模型及其在 DynFrs 中的高效维护。

### 研究专题

- [公平性与鲁棒性](concepts/Fairness_and_Robustness_zh.md) - 如何辨别不同群体承担的错误，并检查条件改变后模型表现是否稳定。
- [分布式 Wasserstein 重心](concepts/Distributed_Wasserstein_Barycenter_zh.md) - 各方保留本地观测时，如何估计共同分布，并衡量为达成一致所需的通信代价。
- [分布式学习](concepts/Distributed_Learning_zh.md) - 数据和计算分散在各处时，设备之间的通信如何影响各自学到的结果。
- [协作评估](concepts/Collaborative_Evaluation_zh.md) - 各方掌握的观测和判断标准不同时，如何共同评估模型、预测结果或样本质量。
- [合成数据与模型坍缩](concepts/Synthetic_Data_and_Model_Collapse_zh.md) - 生成样本的来源、筛选和反复使用如何改变后续模型能再现的数据特征。
- [大语言模型可靠性](concepts/LLM_Reliability_zh.md) - 如何评估语言模型回答的证据、改判的依据和评测分数的适用范围。
- [数据选择](concepts/Data_Selection_zh.md) - 哪些记录值得保留、每条记录应占多大权重，以及如何发现筛选规则造成的遗漏。
- [机器遗忘](concepts/Machine_Unlearning_zh.md) - 怎样消除训练记录的影响、验证遗忘效果，并核算推迟到预测时才发生的计算开销。

### 研究方向

- [AI 与网络](concepts/AI_and_Networks_zh.md) - 网络条件如何影响训练与评估，模型预测又如何帮助网络分配资源。
- [以数据为中心的机器学习](concepts/Data_Centric_Machine_Learning_zh.md) - 研究样本的生成、选择与删除怎样改变模型学到的内容。
- [可信 AI](concepts/Trustworthy_AI_zh.md) - 模型判断的证据、不同群体的误差差异，以及条件变化下的稳定性。

### 研究概念

- [Wasserstein 几何](concepts/Wasserstein_Geometry_zh.md) - Wasserstein 几何用运输代价比较分布，可用于分析样本选择偏差如何加剧模型坍缩。
- [可解释性](concepts/Interpretability_zh.md) - 理解模型行为及训练数据的影响。
- [合成数据的定义与用途](concepts/Synthetic_Data_zh.md) - 用于训练、评估与协作的生成数据。
- [影响函数](concepts/Influence_Functions_zh.md) - 估计训练样本对已训练模型影响的方法。
- [数据孤岛](concepts/Data_Silos_zh.md) - 数据共享受限时的跨机构学习与评估。
- [样本选择偏差](concepts/Sample_Selection_Bias_zh.md) - 数据选择如何使训练或评估所依据的分布产生偏差。
- [模型坍缩](concepts/Model_Collapse_zh.md) - 递归模型训练中的分布退化。
- [认证数据删除](concepts/Certified_Data_Removal_zh.md) - 机器遗忘中的数据删除保证。
- [递归合成数据训练](concepts/Recursive_Synthetic_Data_Training_zh.md) - 反复使用前代模型生成的数据进行训练。

### 研究概览

- [研究](concepts/Research_zh.md) - 乔鑫宝研究设备如何协同学习、训练数据如何塑造模型，以及怎样判断模型的预测是否可靠。

### 研究经历

- [研究经历](concepts/Experience_zh.md) - 香港中文大学的博士研究、浙江大学的机器遗忘研究和新加坡国立大学重庆研究院的科研实习。

### 研究院

- [NUSRI-CQ](concepts/NUSRI_CQ_zh.md) - 乔鑫宝研究实习阶段所在机构。

### 维护日志

- [日志](concepts/log_zh.md) - Wiki 的追加式维护日志。

### 论文列表

- [论文](concepts/Publications_zh.md) - 乔鑫宝的论文索引。

### 资源记录

- [主页肖像资源](concepts/Old_Homepage_Resources_zh.md) - 乔鑫宝个人主页中的肖像与会议图片。

### 项目概览

- [研究项目](concepts/Projects_zh.md) - 分布式估计、合成数据验证、训练后的模型更新与语言模型决策研究。
