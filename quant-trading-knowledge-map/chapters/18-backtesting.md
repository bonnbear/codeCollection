# 18. Backtesting：回测

返回总目录：[量化交易知识地图：概念、策略与学习路线](../README.md)

---

回测：

> 使用历史数据模拟策略过去会如何交易。

基本流程：

```text
历史数据
↓
计算 Signal
↓
生成 Position
↓
模拟交易
↓
扣除交易成本
↓
生成净值曲线
↓
计算风险收益指标
```

常见结果：

- CAGR
- Volatility
- Sharpe
- Sortino
- Maximum Drawdown
- Win Rate
- Turnover
- Exposure

---

## 概念详解

**Backtesting（回测）** 依照当时信息与明确交易规则，模拟历史订单、持仓、现金和净值。

**Equity Curve / NAV（净值曲线）** 记录资金扣除相关费用后的变化；净值 1 到 1.1 表示累计收益 10%，不能只累加每笔盈利忽略未平仓亏损。

**Exposure（敞口）** 是对资产或风险因子的持仓暴露。**Win Rate** 是交易胜率。**Turnover** 是调仓频度和规模的度量；CAGR、波动、Sharpe、Sortino、MDD 的定义见第 2 章。

**Vectorized Backtest（向量化回测）** 常用有效仓位乘收益序列，适合简化研究。**Event-driven Backtest（事件驱动回测）** 按报价、订单、成交等事件推进，更方便模拟部分成交和订单生命周期；二者准确性取决于假设。

### 一期收益怎么算

上一可执行时点的权重 50%，资产本期涨 2%，毛组合收益约为 1%；若本期另发生相当于净值 0.1% 的成本，净收益约为 0.9%。

完整回测还需记账现金、分红、融资、期货结算、调仓和强制平仓；不能把所有资产都按普通股票记账。

### 回测应输出哪些证据

信号形成时间、成交时间和价格、持仓数量、费用、净值和基准都应可追溯。对无交易和恒定仓位等简单情形手工核对，是发现时间错位与成本漏计的有效方法。[scikit-learn：避免数据泄漏](https://scikit-learn.org/stable/common_pitfalls.html)
