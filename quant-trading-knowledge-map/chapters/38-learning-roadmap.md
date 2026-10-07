# 38. 推荐学习顺序

返回总目录：[量化交易知识地图：概念、策略与学习路线](../README.md)

---

### 第一阶段：数据与基础指标

1. OHLCV
2. Return / Log Return
3. CAGR
4. Volatility
5. Drawdown
6. Sharpe

### 第二阶段：第一个策略

1. Signal
2. MA
3. Momentum
4. Trend Following
5. CTA
6. Position

### 第三阶段：正确回测

1. Backtesting
2. Look-Ahead Bias
3. Survivorship Bias
4. Transaction Cost
5. Slippage
6. In-Sample / Out-of-Sample
7. Walk Forward

### 第四阶段：组合与风险

1. Correlation
2. Covariance
3. Position Sizing
4. Volatility Targeting
5. Portfolio Construction
6. Risk Parity

### 第五阶段：股票量化

1. Factor
2. Multi-Factor
3. Cross-Sectional
4. Alpha
5. Factor Neutralization

### 第六阶段：统计套利

1. Regression
2. Stationarity
3. ADF
4. Cointegration
5. Pair Trading
6. Mean Reversion

### 第七阶段：进阶

1. Futures
2. Carry
3. Options
4. Volatility Trading
5. Machine Learning
6. Alternative Data
7. Execution / Market Microstructure

---

## 概念详解

### 每个阶段要解决什么问题

**第一阶段：看懂数据与净值。** 能从价格计算简单收益和对数收益，知道累计收益用复合计算；能解释 CAGR、波动、回撤、Sharpe 分别回答什么问题。练习：手算 100 → 110 → 99 的收益与回撤。

**第二阶段：把想法写成规则。** 明确 MA 窗口、动量方向、趋势入场和目标仓位；CTA 的含义及范围见 [07. CTA / Trend Following](07-cta-trend-following.md)。练习：给出信号为正、为零、为负的确切条件。

**第三阶段：证明回测没有偷看未来。** 明确信息可得时间、成交规则和成本，维护历史股票池，区分 IS / OOS，并完成 Walk-Forward。练习：列出每个字段何时可以用于交易。

**第四阶段：理解组合风险。** 能区分相关与协方差、资金权重与风险贡献、单资产缩放与组合目标波动。练习：比较等金额与风险平价组合。

**第五阶段：从特征到股票组合。** 能定义 Factor、Multi-Factor 和 Cross-Sectional，检验 IC；**Factor Neutralization** 是削弱某些已知暴露，而不是删除全部风险。练习：用历史时点数据形成排序，检查行业和规模暴露。

**第六阶段：验证相对关系。** 区分 Regression、Stationarity、ADF、Cointegration 和 Pair Trading；协整检验有效也不意味着价差可无限加仓。练习：在训练段估计比例，在后段检验交易和关系稳定性。

**第七阶段：按需求进阶。** Futures 用合约、保证金和结算表达敞口；Carry 看持有结构；Options 看权利义务和非线性风险；Machine Learning 学习预测映射；Alternative Data 提供新的信息来源。

### 原清单中另外两个概念

**Volatility Trading（波动率交易）** 主要交易波动水平、期限结构或价差等风险，常用期权表达，并管理 Delta、Gamma、Vega 等。买期权并不只是买波动，还可能承担方向与时间衰减。

**Market Microstructure（市场微观结构）** 研究报价、订单簿、撮合规则、流动性和信息如何影响价格形成与成交。它解释为什么“看见一个价格”与“按这个价格成交”不同。

### 阅读入口与检验标准

按原七阶段推进即可；不必先掌握所有深度学习算法才能做第一个策略。第一个项目应同时证明“规则明确、时间正确、成本完整、结果可复查”。详细定义分布在各主题页；可从 [37. 初学者优先掌握的 25 个概念](37-beginner-checklist.md) 快速定位。

上述阶段与练习是基于本知识地图编排的学习建议，不是盈利承诺。
