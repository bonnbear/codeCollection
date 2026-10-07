# 36. 整体量化研究链路

返回总目录：[量化交易知识地图：概念、策略与学习路线](../README.md)

---

```text
Data
↓
Cleaning
↓
Feature Engineering
↓
Signal / Alpha Research
↓
Position Sizing
↓
Portfolio Construction
↓
Risk Management
↓
Backtesting
↓
OOS / Walk Forward
↓
Transaction Cost
↓
Execution
↓
Live Trading
↓
Monitoring
```

---

## 概念详解

### 每一环要产生什么结果

1. **Data（数据）**：有来源、时间戳、单位和字段口径的观测。
2. **Cleaning（清洗）**：处理重复、缺失、异常、交易日历和公司行为；输出可追溯的数据。
3. **Feature Engineering（特征工程）**：把数据加工成过去收益、波动等可用变量。
4. **Signal / Alpha Research**：检验特征与未来收益关系，明确假设、信号和失效条件；研究信号不等于已证明的 Alpha。
5. **Position Sizing**：把信号变成股数、合约数或权重。
6. **Portfolio Construction**：合并多资产与多信号，处理权重和风险约束。
7. **Risk Management**：控制杠杆、集中度、流动性和尾部风险，设置异常处理规则。
8. **Backtesting**：按明确的信息和成交时间模拟订单、现金、持仓、费用和净值。
9. **OOS / Walk-Forward**：用未参与相应设计的数据检查稳定性，或滚动模拟模型更新。
10. **Transaction Cost**：估计和检验手续费、价差、冲击、融资等；实际应在回测与信号可交易性评估中就加入，并非最后才扣。
11. **Execution**：下单、撤单、拆单、部分成交和错误恢复。
12. **Live Trading（实盘）**：使用真实资金运行；常先用 **Paper Trading（模拟盘）** 检查运行链路，但模拟成交不能完全复现真实市场。
13. **Monitoring（监控）**：持续检查数据新鲜度、订单状态、持仓、风险、成本和收益偏离。

### 一条具体链路

20 日动量特征 → 做多信号 → 10% 目标权重 → 下单成交 → 记录实际持仓与费用 → 比较预测和真实结果。

实际研究是反复迭代的闭环：成本过高可能要求降低调仓频率，容量不足可能要求更换股票池。最终评估区间应避免被迭代过程污染。[scikit-learn：研究与验证中的常见错误](https://scikit-learn.org/stable/common_pitfalls.html)
