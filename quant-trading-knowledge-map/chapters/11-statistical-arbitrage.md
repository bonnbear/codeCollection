# 11. Statistical Arbitrage：统计套利

返回总目录：[量化交易知识地图：概念、策略与学习路线](../README.md)

---

Stat Arb 使用统计规律寻找资产之间的相对定价偏差。

常见类型：

- Pair Trading
- Cointegration
- Relative Value
- Cross-sectional Arbitrage
- Mean Reversion

典型 Pair Trading：

```text
资产 A 与资产 B 长期保持稳定关系
↓
价差突然异常扩大
↓
做空相对高估的一边
做多相对低估的一边
↓
等待价差回归
```

---

## 概念详解

**Statistical Arbitrage（统计套利）** 利用统计估计的相对定价或收益规律交易，收益依赖规律继续存在，可能亏损。

**Pair Trading（配对交易）** 同时交易两种资产的相对关系：做多相对便宜的一边，做空相对贵的一边。数量需要按对冲比例和合约乘数确定。

**Cointegration（协整）** 是非平稳序列的某种组合具有平稳性，提供长期关系的统计依据；高收益相关性本身不足以证明协整。[statsmodels：协整检验](https://www.statsmodels.org/stable/generated/statsmodels.tsa.stattools.coint.html)

**Relative Value（相对价值）** 比较资产之间价格与经济关系，范围包括股票、债券和衍生品。

**Cross-sectional Arbitrage** 是对同一时点多个资产的相对异常构造组合，可能采用行业或因子模型，并非必然无风险。

**Mean Reversion** 是这类策略常用的收益假设，即价差偏离后可能回归。

### 配对算例

定义 S = A − 2B。历史参考值约为零，现 A=105、B=50，则 S=5。若预期 S 下降，可以研究空 1 单位 A、多 2 单位 B；若之后 A=101、B=50，两边毛损益合计为 +4。

价格关系中的截距、对冲比例和单位必须一致。回归比例不必等于资金中性比例；公司基本面变化、融券不足和交易成本都可能破坏回归。
