# 33. Machine Learning

返回总目录：[量化交易知识地图：概念、策略与学习路线](../README.md)

---

常见算法：

- Linear Regression
- Logistic Regression
- Random Forest
- XGBoost
- LightGBM
- Neural Network
- LSTM
- Transformer

通常：

```text
Data
↓
Features
↓
Model
↓
预测 Future Return / Probability / Rank
↓
Signal
↓
Portfolio
```

重要认知：

> **机器学习只是产生 Signal 的一种方法，不等于量化交易本身。**

---

## 概念详解

**Machine Learning（机器学习）** 从训练数据估计输入特征与输出目标之间的关系。在量化中，模型预测只是构建交易信号的一环。

**Features** 是预测时已知的输入；**Label / Target（标签 / 目标）** 是要学习的结果，如未来 5 日收益；**Model（模型）** 是两者间的映射；**Parameters（参数）** 由训练拟合，**Hyperparameters（超参数）** 如树深由验证选择。

### 常见算法分别做什么

- **Linear Regression（线性回归）**：用输入的线性组合预测连续值，如未来收益。
- **Logistic Regression（逻辑回归）**：用于分类，二分类时把线性得分经 sigmoid 转为类别概率；名字有 regression，但通常解决分类。
- **Random Forest（随机森林）**：通过抽样和随机选取特征训练多棵树，再平均或投票，捕捉非线性与交互关系。[scikit-learn：监督学习](https://scikit-learn.org/stable/supervised_learning.html)
- **XGBoost**：梯度提升框架，常用树模型逐步改善损失，并有正则化等控制复杂度。[XGBoost：提升树原理](https://xgboost.readthedocs.io/en/stable/tutorials/model.html)
- **LightGBM**：梯度提升树框架，以直方图、叶子生长等设计改善效率；控制叶子数等参数以避免过拟合。[LightGBM：特性](https://lightgbm.readthedocs.io/en/stable/Features.html)
- **Neural Network（神经网络）**：多层可训练变换组合成非线性函数，不同结构适合不同数据。
- **LSTM（长短期记忆网络）**：一种循环网络，通过门控制信息保留和更新，用来处理序列；仍需明确输入时间顺序和预测目标。[PyTorch：LSTM](https://docs.pytorch.org/docs/stable/generated/torch.nn.LSTM.html)
- **Transformer**：用注意力机制等建模序列元素之间关系；时序预测需确保不能看到未来位置。[原始论文：Attention Is All You Need](https://arxiv.org/abs/1706.03762)

### 预测任务与交易收益

**Future Return** 是未来指定区间的收益，属于回归目标；**Probability** 可是上涨类别概率；**Rank** 是资产未来相对表现的排序。

预测上涨概率 60%，并不意味着应满仓：还要估计涨跌幅、成本、概率校准和风险约束。

**Loss（损失函数）** 衡量预测错误；**Regularization** 限制复杂度。优化准确率或均方误差，不能自动得到最高净 Sharpe。先建立简单基线、按时间验证，并避免标签重叠和泄漏。
