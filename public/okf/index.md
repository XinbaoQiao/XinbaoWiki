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

- [Curriculum Vitae](concepts/CV.md) - Academic CV of Xinbao Qiao, PhD student in Information Engineering at The Chinese University of Hong Kong.

### CV 摘要

- [简历](concepts/CV_zh.md) - 乔鑫宝的学术简历。现为香港中文大学信息工程系博士生。

### Education timeline

- [Education](concepts/Education.md) - Xinbao Qiao studied communication engineering at Shandong University and artificial intelligence at Zhejiang University. He is pursuing a PhD in Information Engineering at CUHK.

### Maintenance log

- [Log](concepts/log.md) - Append-only maintenance log for the wiki.

### Model family

- [Random Forest](concepts/Random_Forest.md) - A random forest combines the predictions of many trees. Only trees trained on a withdrawn record may need repair.

### PhD student

- [Xinbao Qiao](concepts/Xinbao_Qiao.md) - PhD student in Information Engineering at The Chinese University of Hong Kong. His research spans AI and Networks, Data-Centric Machine Learning and Trustworthy AI.

### Project overview

- [Research projects](concepts/Projects.md) - Research projects on distributed learning, synthetic data, machine unlearning and language model reliability.

### Public research university

- [Shandong University](concepts/Shandong_University.md) - Xinbao Qiao completed his bachelor’s degree in Communication Engineering at Shandong University in 2022.
- [The Chinese University of Hong Kong](concepts/The_Chinese_University_of_Hong_Kong.md) - Xinbao Qiao is a doctoral student in Information Engineering at CUHK, where he studies communication in distributed learning.
- [Zhejiang University](concepts/Zhejiang_University.md) - Xinbao Qiao completed his master’s degree in Artificial Intelligence at Zhejiang University in 2025.

### publication

- [Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness](concepts/Soft_Weighted_Machine_Unlearning.md) - Reweighting examples can narrow error gaps between groups while preserving information that outright deletion would discard.
- [Beyond Binary Erasure: Soft-Weighted Unlearning for Fairness and Robustness](concepts/Soft_Weighted_Machine_Unlearning_zh.md) - 调整样本权重有助于缩小群体间的错误率差距，同时保留直接删除样本会丢掉的预测信息。
- [Decentralized Free-Support Wasserstein Barycenter](concepts/Decentralized_Free_Support_Wasserstein_Barycenter.md) - Nodes exchange support point locations with neighbors so the Wasserstein barycenter can capture fine detail without a dense grid.
- [Decentralized Free-Support Wasserstein Barycenter](concepts/Decentralized_Free_Support_Wasserstein_Barycenter_zh.md) - 各节点与邻居交换支撑点位置，让 Wasserstein 重心无需稠密网格也能保留几何细节。
- [DynFrs: An Efficient Framework for Machine Unlearning in Random Forest](concepts/DynFrs.md) - DynFrs can process several deletions with one branch repair while preserving the distribution of a forest retrained on the remaining data.
- [DynFrs: An Efficient Framework for Machine Unlearning in Random Forest](concepts/DynFrs_zh.md) - DynFrs 可以把多次删除合并为一次分支重建，并保证更新后的随机森林与用剩余数据重新训练的森林同分布。
- [EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems](concepts/EviCon.md) - A misleading explanation can make a wrong answer more persuasive, even to a language model that initially got it right.
- [EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems](concepts/EviCon_zh.md) - 同伴为错误答案附上误导性解释，可能诱使原本答对的语言模型放弃正确答案。
- [Hessian-Free Online Certified Unlearning](concepts/Hessian_Free_Online_Certified_Unlearning.md) - Precomputing each record’s influence from the training trajectory reduces the work needed for each certified deletion.
- [Hessian-Free Online Certified Unlearning](concepts/Hessian_Free_Online_Certified_Unlearning_zh.md) - 沿训练轨迹预先估计每条记录的影响，可减少每次收到认证删除请求后要做的计算。
- [Illusory Pattern Perception Drives Spurious Inference in Large Language Models](concepts/Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models.md) - Language models can mistake more coverage for a better record, even when the share of positive reports is identical.
- [Illusory Pattern Perception Drives Spurious Inference in Large Language Models](concepts/Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models_zh.md) - 即使正面报道占比相同，语言模型也可能把报道更多的社群或公司评价得更高。
- [When Sample Selection Bias Precipitates Model Collapse](concepts/When_Sample_Selection_Bias_Precipitates_Model_Collapse.md) - Filtering synthetic data can accelerate model collapse when each site repeatedly rejects valid examples that are rare locally.
- [When Sample Selection Bias Precipitates Model Collapse](concepts/When_Sample_Selection_Bias_Precipitates_Model_Collapse_zh.md) - 如果各站点反复筛掉本地少见的有效样本，筛选合成数据反而可能加速模型坍缩。

### Publication list

- [Publications](concepts/Publications.md) - Xinbao Qiao’s papers, with publication details and links to papers and code.

### Research area

- [AI and Networks](concepts/AI_and_Networks.md) - AI and Networks studies machine learning for network optimization and communication for distributed training and inference.
- [Data-Centric Machine Learning](concepts/Data_Centric_Machine_Learning.md) - From synthetic data generation to data deletion, Xinbao Qiao studies how individual examples affect predictions and how to remove their influence.
- [Trustworthy AI](concepts/Trustworthy_AI.md) - Xinbao Qiao studies biases in language model judgments, error propagation among agents and interventions that correct specific behaviors.

### Research concept

- [Certified Data Removal](concepts/Certified_Data_Removal.md) - A removal certificate bounds the difference between an updated model and a model retrained without the specified records.
- [Collaborative Evaluation](concepts/Collaborative_Evaluation.md) - Evidence from several sites can help distinguish a generation error from a valid example that one site rarely sees.
- [Data Silos](concepts/Data_Silos.md) - Sites can exchange information about their data distributions to identify gaps in local records.
- [Distributed Wasserstein barycenters](concepts/Distributed_Wasserstein_Barycenter.md) - Each site keeps its observations local. Together the sites seek a distribution that minimizes the weighted cost of transporting mass to their local distributions.
- [Influence Functions](concepts/Influence_Functions.md) - An influence function estimates how a small change in the weight of one training example affects a fitted model or a prediction.
- [Interpretability](concepts/Interpretability.md) - An explanation can be tested by changing a feature or training example and checking whether the prediction changes as expected.
- [Model Collapse](concepts/Model_Collapse.md) - Successive models trained on earlier outputs may lose the ability to reproduce rare cases.
- [Recursive Synthetic Data Training](concepts/Recursive_Synthetic_Data_Training.md) - When one model’s outputs enter the next model’s training set, errors in generation or filtering can carry over.
- [Sample Selection Bias](concepts/Sample_Selection_Bias.md) - When selection favors some cases over others, a training or evaluation set can misrepresent the population the model will encounter.
- [Synthetic data and its uses](concepts/Synthetic_Data.md) - Generated examples can supplement observed data. A collection of plausible examples may still omit rare cases.
- [Wasserstein Geometry](concepts/Wasserstein_Geometry.md) - Wasserstein distance compares distributions through the cost of moving probability mass, accounting for how much moves and how far.

### Research experience

- [Experience](concepts/Experience.md) - Doctoral research at CUHK, a research internship at NUSRI-CQ and master’s research at Zhejiang University.

### Research institute

- [NUSRI-CQ](concepts/NUSRI_CQ.md) - During his internship at NUSRI-CQ, Xinbao Qiao studied synthetic data selection and biases in language model judgments.

### Research overview

- [Research](concepts/Research.md) - Xinbao Qiao studies distributed optimization, the influence of training data and the reliability of language models across AI and Networks, Data-Centric Machine Learning and Trustworthy AI.

### Research topic

- [Data Selection](concepts/Data_Selection.md) - Selection determines which examples enter training. Weighting sets how strongly each example contributes.
- [Distributed Learning](concepts/Distributed_Learning.md) - Devices train together by exchanging updates through a server or directly with neighbors. The network determines when each update reaches other devices.
- [Fairness and Robustness](concepts/Fairness_and_Robustness.md) - Error rates across groups reveal disparities that overall accuracy can hide. Changes to inputs or labels test how well predictions hold up.
- [Language model reliability](concepts/LLM_Reliability.md) - Language model reliability concerns the ability to ground judgments in evidence, recognize uncertainty and resist misleading information.
- [Machine Unlearning](concepts/Machine_Unlearning.md) - Machine unlearning aims to remove a record’s influence from a trained model. Retraining on the remaining data provides a benchmark.
- [Synthetic data and model collapse](concepts/Synthetic_Data_and_Model_Collapse.md) - When filtered outputs become training data, a class missing from one generation can grow progressively rarer in later generations.

### Resource inventory

- [Portraits and conference images](concepts/Old_Homepage_Resources.md) - A studio portrait of Xinbao Qiao, a photograph from ICLR 2025 and an AI-generated illustration of ICML 2026.

### Technical skills

- [Skills](concepts/Skills.md) - Xinbao Qiao’s programming languages, machine learning frameworks, research tools and language proficiency.

### Wiki index

- [Site index](concepts/index.md) - Research areas, topics and related concepts, with links to projects, papers and academic records.

### Wiki 索引

- [全站索引](concepts/index_zh.md) - 按研究方向浏览专题与相关概念，查找项目、论文和学术经历。

### 公立研究型大学

- [山东大学](concepts/Shandong_University_zh.md) - 乔鑫宝于 2022 年获得山东大学通信工程工学学士学位。
- [浙江大学](concepts/Zhejiang_University_zh.md) - 乔鑫宝于 2025 年获得浙江大学人工智能工学硕士学位。
- [香港中文大学](concepts/The_Chinese_University_of_Hong_Kong_zh.md) - 乔鑫宝在香港中文大学信息工程系攻读博士学位，研究分布式学习中设备之间的信息交换。

### 博士生

- [乔鑫宝](concepts/Qiao_Xinbao_zh.md) - 香港中文大学信息工程系博士生，研究方向为 AI 与网络、以数据为中心的机器学习和可信 AI。

### 技术技能

- [技能](concepts/Skills_zh.md) - 乔鑫宝使用的编程语言、机器学习框架和科研写作工具，以及中英文语言能力。

### 教育时间线

- [教育经历](concepts/Education_zh.md) - 乔鑫宝在山东大学学习通信工程，在浙江大学获人工智能工学硕士学位，现于香港中文大学攻读信息工程博士学位。

### 模型族

- [随机森林](concepts/Random_Forest_zh.md) - 随机森林汇总多棵决策树的预测。删除一条记录时，只有用过它的树可能需要重建。

### 研究专题

- [公平性与鲁棒性](concepts/Fairness_and_Robustness_zh.md) - 比较不同群体的错误率，再改变输入或训练条件，检验哪些人更容易被误判、哪些变化会使模型失准。
- [分布式学习](concepts/Distributed_Learning_zh.md) - 设备通过服务器或直接与邻居交换更新，共同训练模型。通信方式决定各台设备能用上哪些信息。
- [合成数据与模型坍缩](concepts/Synthetic_Data_and_Model_Collapse_zh.md) - 训练集反复使用经过筛选的生成样本时，一代中遗漏的类别可能在后续几代中逐渐消失。
- [大语言模型可靠性](concepts/LLM_Reliability_zh.md) - 语言模型可靠性研究考察模型能否依据证据作出判断、识别不确定性并抵抗误导性信息。
- [数据选择](concepts/Data_Selection_zh.md) - 筛选决定哪些记录进入训练集，加权决定模型在多大程度上从每条记录中学习。
- [机器遗忘](concepts/Machine_Unlearning_zh.md) - 机器遗忘更新已训练的模型，以消除指定记录的影响。用剩余数据重新训练的模型提供了检验基准。

### 研究方向

- [AI 与网络](concepts/AI_and_Networks_zh.md) - AI 与网络研究机器学习在网络优化中的应用，以及网络如何支持分布式训练和推理。
- [以数据为中心的机器学习](concepts/Data_Centric_Machine_Learning_zh.md) - 从合成数据生成到训练数据删除，乔鑫宝研究样本的选择和权重如何改变预测，以及如何消除特定记录的影响。
- [可信 AI](concepts/Trustworthy_AI_zh.md) - 乔鑫宝研究语言模型的推断偏差、错误在多智能体系统中的传播，以及纠正特定行为的干预方法。

### 研究概念

- [Wasserstein 几何](concepts/Wasserstein_Geometry_zh.md) - 用移动概率质量所需的代价衡量分布之间的差异。移动的距离和需要移动的数量都会影响结果。
- [分布式 Wasserstein 重心](concepts/Distributed_Wasserstein_Barycenter_zh.md) - 各站点保留本地观测，通过交换估计结果，寻找一个到各地分布的加权运输代价最小的共同分布。
- [协作评估](concepts/Collaborative_Evaluation_zh.md) - 多个站点用各自的观测核验同一批样本，帮助区分生成错误与本地少见的有效样本。
- [可解释性](concepts/Interpretability_zh.md) - 把模型的判断追溯到输入特征或训练记录，再改变这些因素，检验预测是否按预期变化。
- [合成数据的定义与用途](concepts/Synthetic_Data_zh.md) - 模型或模拟器生成的样本可以补充实测数据。核验时还要看整批样本能否覆盖少见情形。
- [影响函数](concepts/Influence_Functions_zh.md) - 小幅提高某条训练记录的权重时，影响函数可以估计模型参数或某次预测会改变多少。
- [数据孤岛](concepts/Data_Silos_zh.md) - 各机构保留本地记录时，可以交换分布信息，识别单个站点缺少的样本。
- [样本选择偏差](concepts/Sample_Selection_Bias_zh.md) - 有些类别比其他类别更容易入选，训练集或评测集就可能无法代表模型实际面对的人群。
- [模型坍缩](concepts/Model_Collapse_zh.md) - 连续几代模型用上一代的输出训练，少见类别可能越来越少，直至模型难以再生成它们。
- [认证数据删除](concepts/Certified_Data_Removal_zh.md) - 认证数据删除给出可证明的界限，说明更新后的模型与剔除指定记录后重新训练的模型能相差多少。
- [递归合成数据训练](concepts/Recursive_Synthetic_Data_Training_zh.md) - 一代模型的输出成为下一代的训练样本，生成和筛选中的偏差也可能随之传递。

### 研究概览

- [研究](concepts/Research_zh.md) - 乔鑫宝的研究涉及 AI 与网络、以数据为中心的机器学习和可信 AI，关注分布式优化、训练数据的影响及语言模型的可靠性。

### 研究经历

- [研究经历](concepts/Experience_zh.md) - 乔鑫宝在香港中文大学的博士研究、在新加坡国立大学重庆研究院的科研实习及在浙江大学的硕士研究。

### 研究院

- [NUSRI-CQ](concepts/NUSRI_CQ_zh.md) - 乔鑫宝在新加坡国立大学重庆研究院实习期间，研究合成样本筛选和语言模型的判断偏差。

### 维护日志

- [日志](concepts/log_zh.md) - Wiki 的追加式维护日志。

### 论文列表

- [论文](concepts/Publications_zh.md) - 乔鑫宝的论文索引。

### 资源记录

- [肖像与会议图片](concepts/Old_Homepage_Resources_zh.md) - 乔鑫宝的棚拍肖像、ICLR 2025 现场照片及 AI 生成的 ICML 2026 主题图片。

### 项目概览

- [研究项目](concepts/Projects_zh.md) - 乔鑫宝与合作者在分布式学习、合成数据、机器遗忘和语言模型可靠性方面的研究项目。
