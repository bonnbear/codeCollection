# 05. Position 与 Position Sizing

返回总目录：[量化交易知识地图：概念、策略与学习路线](../README.md)

---

Signal 只告诉你方向，Position 决定实际持有多少仓位。

常见仓位方法：

- Fixed Amount：固定金额
- Fixed Percentage：固定比例
- ATR Position Sizing
- Volatility Scaling
- Volatility Targeting
- Risk Parity
- Kelly Criterion

一个重要原则：

> **高波动资产通常配置更小仓位，低波动资产配置更大仓位。**

---

## 概念详解

**Position** 可用股数、合约数、名义金额或净值权重表达。**Position Sizing** 是把交易方向和风险预算转换成实际仓位，必须注明单位。

- **Fixed Amount**：每次配置固定金额，如每个信号买 1 万元。
- **Fixed Percentage**：按当前净值比例配置，如净值 100 万时配 10 万、净值 80 万时配 8 万。
- **ATR Position Sizing**：按平均真实波幅及容许损失估算数量。ATR 只衡量价格波幅；若用 k × ATR 作为止损距离，则数量 ≈ 风险预算 / (k × ATR × 每价格单位对应金额)。止损成交可能跳空，实际损失可超过预算。[Fidelity：ATR](https://www.fidelity.com/learning-center/trading-investing/technical-analysis/technical-indicator-guide/atr)
- **Volatility Scaling**：用波动率调节仓位，使高波动资产数量通常更小。
- **Volatility Targeting**：以组合目标波动率为依据缩放整体仓位，详见第 17 章。
- **Risk Parity**：按组合风险贡献配置，而非简单等金额，详见第 16 章。
- **Kelly Criterion（凯利准则）**：最大化长期期望对数财富的配置规则。对“胜率 p、每亏 1 单位可赚 b 单位”的简单二元赌局，下注比例为 p − (1−p)/b；金融收益分布更复杂，不能直接套用。

### 仓位算例

净值 100 万，单笔风险预算 0.5% 即 5,000 元；每股预设退出距离 5 元，粗略数量为 1,000 股。若股价 100 元，对应名义金额 10 万，资金占比 10%。“风险预算 0.5%”与“资金仓位 10%”含义不同。

凯利对胜率和收益估计很敏感，仓位还需受杠杆、流动性和集中度约束。
