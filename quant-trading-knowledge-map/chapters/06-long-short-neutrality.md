# 06. Long、Short 与 Market Neutral

返回总目录：[量化交易知识地图：概念、策略与学习路线](../README.md)

---

### Long

做多：价格上涨获利。

### Short

做空：先卖出，价格下跌后买回获利。

### Long Only

只允许做多。

### Long / Short

同时持有多头和空头。

### Market Neutral

尽量降低整体市场方向风险。

例如：

```text
Long 100 万
Short 100 万
```

目标不是预测大盘涨跌，而是：

> **Long 组合的表现优于 Short 组合。**

进一步还有：

- Beta Neutral
- Dollar Neutral
- Industry Neutral
- Factor Neutral

---

## 概念详解

**Long** 持有资产或相应多头头寸，价格上涨通常获利。**Short** 可通过借券卖出或衍生品建立负方向敞口；借券卖出需后续买回还券，还可能支付借券费和股息补偿。

**Long Only** 只持有多头和现金；**Long / Short** 同时持有多空，可交易相对表现。空头并不自动消除风险。

**Dollar Neutral（资金中性）**：多空名义金额相等。**Beta Neutral**：对指定市场因子的合计 Beta 暴露接近零。**Industry Neutral**：尽量抵消行业暴露。**Factor Neutral**：尽量抵消某些规模、价值等因子暴露。**Market Neutral** 是降低市场方向暴露的目标，具体需要说明采用哪种中性约束。

### 资金中性不一定是 Beta 中性

多头 100 万、Beta 1.5；空头 100 万、Beta 0.8。资金净敞口为零，但市场 Beta 的金额暴露约为 150 万 − 80 万 = 70 万。

**Gross Exposure（总敞口）** 为多空金额绝对值之和；**Net Exposure（净敞口）** 为多头金额减空头金额。净值 100 万时，上例总敞口 200%、净敞口 0%。

多头涨 3%、空头标的涨 1%，等额头寸的毛价差收益为 2 万；还要扣成本。中性组合仍可能受到个股跳跃、相关性变化、借券召回和拥挤交易影响。[CFA：风险因子与 Alpha](https://rpc.cfainstitute.org/research/foundation/2016/portfolio-structuring-and-the-value-of-forecasting)
