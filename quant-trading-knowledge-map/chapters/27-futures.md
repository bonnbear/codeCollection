# 27. Futures：期货

返回总目录：[量化交易知识地图：概念、策略与学习路线](../README.md)

---

CTA 经常使用期货。

重要概念：

- Futures Contract
- Expiry
- Margin
- Leverage
- Mark-to-Market
- Roll
- Continuous Contract
- Basis
- Contango
- Backwardation

### Basis

$$
Basis = Futures - Spot
$$

---

## 概念详解

**Futures Contract（期货合约）** 是交易所标准化的合约，约定标的、数量、到期及结算方式；盈亏按合约价值计算。

**Expiry（到期）** 是合约按规则终止交易或结算的时间；最后交易日、交割日等可能不同。

**Contract Multiplier（合约乘数）** 把报价变化换算成盈亏。价格 100、乘数 10，单手名义价值为 1,000；价格每变动 1，单手盈亏为 10。

**Margin（保证金）** 是支持履约的资金，包含初始和维持保证金；不是买入现货的全价，也不是最大可能损失。

**Leverage（杠杆）** 要明确分母：可用名义价值 / 账户净值描述组合杠杆，名义价值 / 占用保证金只是另一种比率。[CME：期货保证金](https://www.cmegroup.com/education/courses/understanding-the-benefits-of-futures/the-benefits-of-futures-margins)

**Mark-to-Market（盯市）** 按结算规则更新盈亏并增减资金，亏损可能要求补充保证金。[CME：每日盈亏与风险管理](https://www.cmegroup.com/education/courses/things-to-know-before-trading-cme-futures/position-and-risk-management)

**Roll（展期 / 换月）** 平掉近月、建立远月头寸，延续敞口。**Continuous Contract（连续合约）** 是按规则拼接不同月份价格的研究序列，本身不是可直接交易的单一合约；复权拼接也不等于真实交易盈亏。

**Basis（基差）** 有不同符号约定。本页原公式使用“期货−现货”，另一些市场习惯使用“现货−期货”，比较时必须统一。

**Contango** 通常指远月价格高于近月，**Backwardation** 指远月低于近月；有些表述比较期货与现货，应先说明口径。[CME：期货期限结构](https://www.cmegroup.com/education/courses/introduction-to-base-metals/what-is-contango-and-backwardation)

### 换月误区

近月 100、远月 102，从近月多头换到远月后，拼接序列的 2 元差价不能直接当作一天盈利。应按真实合约逐日收益、成交、乘数和费用记账。
