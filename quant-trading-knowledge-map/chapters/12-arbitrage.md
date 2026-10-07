# 12. Arbitrage：套利

返回总目录：[量化交易知识地图：概念、策略与学习路线](../README.md)

---

套利比统计套利更强调可识别的定价差异。

常见类型：

- Spot-Futures Arbitrage：期现套利
- Calendar Spread：跨期套利
- Cross-Exchange Arbitrage：跨市场套利
- ETF Arbitrage
- Convertible Bond Arbitrage
- Funding Rate Arbitrage
- Options Arbitrage

核心：

> **同一个或高度相关的资产出现不合理价格差。**

---

## 概念详解

严格的 **Arbitrage（套利）** 在理想条件下指不承担净风险而获得确定性收益的机会；实务中许多被称为“套利”的策略仍有基差、执行、信用和融资风险。

- **Spot-Futures Arbitrage（期现套利）**：比较期货价格与现货加融资、仓储、收益等形成的合理关系。期货偏贵时可能买现货、卖期货，但需考虑交割与成本。
- **Calendar Spread（跨期价差）**：买卖同一标的不同到期月份合约，交易期限结构；远近月价差变化会造成损失。
- **Cross-Exchange Arbitrage（跨交易所套利）**：利用不同场所价差；需确保两边可成交，转账或转仓期间也有风险。
- **ETF Arbitrage**：通过 ETF 市价与可申赎资产组合价值之间的差异交易，通常依赖授权参与人及申赎机制；普通投资者不必具备同样路径。
- **Convertible Bond Arbitrage（可转债套利）**：常见为买可转债并卖空部分股票对冲，仍暴露于信用、波动率和对冲误差。
- **Funding Rate Arbitrage（资金费率套利）**：常见为现货与永续合约对冲，收取某方向资金费；费率可能变号，还存在基差和平台风险。
- **Options Arbitrage**：交易期权价格间应满足的关系，如看涨看跌平价；需要相同标的、到期和合约条件。

### 算例

一处可买价 100、另一处可卖价 100.2，表面差额 0.2；若手续费、转移和冲击合计 0.25，净收益反而为 −0.05。

期货曲线受持有成本和供需等影响，不能仅因远月贵于近月就判断有套利机会。[CME：Contango 与 Backwardation](https://www.cmegroup.com/education/courses/introduction-to-base-metals/what-is-contango-and-backwardation)
