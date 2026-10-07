# 29. Options：期权

返回总目录：[量化交易知识地图：概念、策略与学习路线](../README.md)

---

基础概念：

- Call
- Put
- Strike
- Expiration
- Premium
- ITM
- ATM
- OTM

### Greeks

| Greek | 含义 |
| --- | --- |
| Delta | 期权价格对标的价格变化的敏感度 |
| Gamma | Delta 对标的价格变化的敏感度 |
| Theta | 时间价值衰减 |
| Vega | 对隐含波动率变化的敏感度 |
| Rho | 对利率变化的敏感度 |

进一步：

- Implied Volatility
- Realized Volatility
- Volatility Smile
- Volatility Skew
- Volatility Surface

---

## 概念详解

### 合约条款与价内外

**Call（看涨期权）** 给买方按行权价买入标的的权利；**Put（看跌期权）** 给买方卖出的权利。卖方承担相应义务。

**Strike（行权价 K）** 是行权时使用的价格；**Expiration（到期日）** 是权利终止的日期；**Premium（权利金）** 是买方支付、卖方收取的期权价格，还需乘合约数量与乘数。

**ITM（价内）**：立即行权具有正内在价值；Call 为标的价格 S 大于 K，Put 为 S 小于 K。**ATM（平值）**：S 接近 K。**OTM（价外）**：立即行权无正内在价值。

**Intrinsic Value（内在价值）**：Call 为 max(S−K,0)，Put 为 max(K−S,0)。**Time Value（时间价值）**：期权价格减内在价值。[OIC：期权基础](https://www.optionseducation.org/optionsoverview/options-basics)

### 到期收益例子

买 Call，K=100，权利金 5，到期 S=108，每标的单位净利润为 8−5=3；到期 S=103 虽然价内，净利润仍为 −2。忽略费用时到期盈亏平衡点为 105。价内不等于已经盈利。

### Greeks：其余条件不变时的局部敏感度

- **Delta**：标的价格变动一个单位，期权价格预计变动多少。Delta=0.5，标的小幅涨 1，期权价格局部约涨 0.5。
- **Gamma**：Delta 对标的价格的变化率，衡量上述敏感度随价格变化的速度。
- **Theta**：随时间流逝的价格变化；长仓普通期权通常时间衰减，但不是对所有合约条件都恒定为负。
- **Vega**：隐含波动率改变时的价格敏感度，报价常按波动率增加 1 个百分点报告。
- **Rho**：利率改变时的价格敏感度；报告单位可能为一个百分点或一个基点，需要核对。

Greeks 是模型局部估计，跳跃、多个变量同时变化时不能简单当作精确预测。[OIC：Greeks](https://prd-web.optionseducation.org/advancedconcepts/understanding-options-greeks)

### 波动率相关概念

**Implied Volatility（隐含波动率 / IV）** 是由市场期权价格在某定价模型中反推的波动率参数，不是保证实现的未来波动。

**Realized Volatility（已实现波动率 / RV）** 从实际历史价格变化计算。

**Volatility Smile（微笑）**：同到期期权的 IV 随行权价呈两端较高等形态。**Skew（偏斜）**：IV 随行权价存在不对称倾斜。**Surface（曲面）**：同时按行权价和到期时间描述 IV。[OIC：波动率与 Greeks](https://prd-web.optionseducation.org/advancedconcepts/volatility-the-greeks)
