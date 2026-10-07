# 20. In-Sample / Out-of-Sample

返回总目录：[量化交易知识地图：概念、策略与学习路线](../README.md)

---

### In-Sample

用于研究和参数选择的数据。

### Out-of-Sample

没有参与策略设计的数据，用来检验泛化能力。

基本原则：

> **真正应该关注的是 OOS 表现，而不是历史样本内的漂亮曲线。**

---

## 概念详解

**In-Sample（样本内 / IS）** 是用于拟合、规则设计或参数选择的数据。**Out-of-Sample（样本外 / OOS）** 是相对于这些设计决策没有被使用的数据。

**Training Set（训练集）** 拟合模型；**Validation Set（验证集）** 选参数、阈值和模型；**Test Set（测试集）** 在研究规则冻结后做最终评估。验证集被用来选择模型，就不能继续当作完全独立的最终测试证据。

### 按时间切分的例子

2015–2020 年训练、2021–2022 年验证、2023–2025 年最终测试。只在训练 / 验证阶段决定均线窗口，然后固定规则测试后段。

若看到测试结果不好后又换窗口、再测同一段，这段数据已参与设计；需要新的独立数据或对整个研究过程进行更严格评估。

OOS 仍可能恰逢一种市场环境，应同时看不同阶段、交易数量、成本和参数敏感性。时序切分不能自动消除跨区间标签重叠。[scikit-learn：TimeSeriesSplit](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html)
