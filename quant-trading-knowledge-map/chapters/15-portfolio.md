# 15. Portfolio：组合构建

返回总目录：[量化交易知识地图：概念、策略与学习路线](../README.md)

---

常见概念：

- Asset Allocation
- Portfolio Construction
- Portfolio Optimization
- Diversification
- Correlation Matrix
- Covariance Matrix
- Efficient Frontier
- Minimum Variance Portfolio
- Maximum Sharpe Portfolio

---

## 概念详解

**Portfolio（组合）** 是多个资产或策略及其持仓权重的集合。**Asset Allocation（资产配置）** 决定股票、债券、商品等大类的比例；**Portfolio Construction（组合构建）** 将信号转成满足风险和交易约束的具体权重。

**Diversification（分散）** 分散风险来源，关键是收益关系和共同风险，而非仅增加股票数量。

**Correlation Matrix / Covariance Matrix** 分别列出每对资产的相关系数 / 协方差；对角线分别为 1 / 各自方差，是组合风险计算的输入。

**Portfolio Optimization（组合优化）** 在权重、做空、行业、杠杆等限制下，寻找目标函数较好的权重。目标函数可能包括预期收益、风险和交易成本。

- **Efficient Frontier（有效前沿）**：给定资产、估计值和约束下，在同等风险下预期收益最高、或同等预期收益下风险最低的组合集合。
- **Minimum Variance Portfolio（最小方差组合）**：在约束下最小化组合方差，仍可能亏损。
- **Maximum Sharpe Portfolio（最大 Sharpe 组合）**：在估计预期收益、协方差、无风险收益和约束下最大化预期 Sharpe；估计误差可能使样本外效果变差。

### 简单组合例子

组合 A 配股票 80%、债券 20%；组合 B 各配 50%。不能仅按股票数量判断哪一个更分散，需要计算权重、波动和相关性。

**Rebalancing（再平衡）** 是按日期或偏离阈值调整持仓；价格涨跌会改变实际权重，即使没有交易也会漂移。

优化输出是模型下的结果，并非已知未来的最佳组合。[CFA：组合构建与有效组合](https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/portfolio-risk-return-part-1)
