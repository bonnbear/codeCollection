# 07. CTA / Trend Following

返回总目录：[量化交易知识地图：概念、策略与学习路线](../README.md)

---

CTA 常见于期货、商品、股指、债券、外汇等系统化交易。

本章以下趋势跟踪示例的核心思想：

> **趋势已经形成后，认为它可能继续。**

CTA 的范围更广，不能与趋势跟踪完全等同，详见下方定义。

### Moving Average

例如：

```text
MA20 > MA60 → Long
MA20 < MA60 → Short
```

### Breakout

例如：

```text
突破过去 50 日最高价 → Long
跌破过去 50 日最低价 → Short
```

### Time-Series Momentum / TSMOM

根据一个资产自身过去的收益判断方向。

例如：

```text
过去 12 个月收益 > 0 → Long
过去 12 个月收益 < 0 → Short
```

CTA 常见模块：

- Trend Signal
- Momentum
- Breakout
- ATR
- Volatility Target
- Position Sizing
- 多市场组合
- Risk Management

---

## 概念详解

**CTA** 是 Commodity Trading Advisor 的缩写，在美国监管语境中指提供商品利益相关交易建议的一类主体；市场讨论中也常用来指管理期货策略。CTA 可以采用趋势、套利或其他方法，并不等同于趋势跟踪。[CFTC：CTA 定义](https://www.cftc.gov/IndustryOversight/Intermediaries/index.htm)

**Trend Following（趋势跟踪）** 根据已形成的价格方向建立仓位，通常接受多次小亏以参与较长趋势。

**Moving Average（MA，均线）** 是过去 n 个价格的平均，平滑短期波动。MA20 比 MA60 更快响应变化；两者交叉是一个规则，不保证趋势继续。

**Momentum（动量）** 是利用过去表现与随后表现之间关系的研究方向。**TSMOM（时间序列动量）** 看资产自身过去的收益符号；经典研究使用过去 12 个月的超额收益构建信号。[原始研究：Time Series Momentum](https://www.aqr.com/Insights/Research/Journal-Article/Time-Series-Momentum)

**Breakout（突破）** 是超过历史区间高点或跌破低点。**Donchian Channel（唐奇安通道）** 用过去 n 期最高价和最低价构成上下轨；用于判断当天突破时，历史窗口应排除当天。

**ATR（平均真实波幅）**：先算 TR = max(当期高−低，\|当期高−前收\|，\|当期低−前收\|)，再平滑得到 ATR。它可捕捉跳空，单位是价格，不表示方向。

### 从信号到组合

Trend Signal 判方向 → Position Sizing 定数量 → Volatility Target 调整风险 → 多市场组合分散来源 → Risk Management 限制杠杆、集中度和损失。

例如昨日前 50 日最高价为 100，今日收盘 102，则收盘确认的突破信号只能指导此后的可交易时点。盘整行情容易反复触发相反信号，形成 **Whipsaw（来回止损）**。
