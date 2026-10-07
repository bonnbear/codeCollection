# 08. Mean Reversion：均值回归

返回总目录：[量化交易知识地图：概念、策略与学习路线](../README.md)

---

核心思想：

> **价格偏离正常水平过多后，存在向平均水平回归的可能。**

与趋势策略形成鲜明对比：

| 策略 | 思路 |
| --- | --- |
| Trend Following | 涨了以后认为可能继续涨 |
| Mean Reversion | 涨得过多后认为可能回落 |

### Z-score

$$
Z = \frac{x - \mu}{\sigma}
$$

例如：

- Z \> 2：高于窗口均值超过 2 个标准差。
- Z \< -2：低于窗口均值超过 2 个标准差。

这描述偏离尺度，不直接等于统计显著性或回归概率。

常见工具：

- Moving Average
- Bollinger Bands
- RSI
- Z-score

---

## 概念详解

**Mean Reversion（均值回归）** 假设某个变量的偏离具有向参考水平恢复的倾向。变量可以是收益、价差或相对估值；“价格曾经较低”本身不是会回去的依据。

**Moving Average** 可作为滚动参考水平，但它会随新数据变化。应明确回归的是哪个变量、哪个时间尺度的均值。

**Z-score** 把偏离换算成标准差单位：Z = (x − μ) / σ。x 为当前变量，μ、σ 为历史窗口的均值和标准差。

**Bollinger Bands（布林带）**：以均线为中轨，上下轨通常为均线 ± k × 滚动标准差；常见参数是 20 期、k=2，但不是普遍有效的参数。[Fidelity：布林带](https://www.fidelity.com/learning-center/trading-investing/technical-analysis/technical-indicator-guide/bollinger-bands)

**RSI（相对强弱指标）**：用近期平滑平均涨幅与跌幅的比值 RS 计算 RSI = 100 − 100/(1+RS)，取值一般为 0–100。70 / 30 是常见参考线，强趋势中可能长时间停留在“超买 / 超卖”区域。[Fidelity：RSI](https://www.fidelity.com/learning-center/trading-investing/technical-analysis/technical-indicator-guide/RSI)

### 算例与边界

价差历史均值 10、标准差 2，当前 14，Z=2。若有证据支持价差平稳，可研究做空价差、回到均值时平仓；同时要规定最大持有期和失效条件。

Z=2 只描述历史尺度下的偏离，不保证回归，也不能未经分布假设就称为“只有约 2% 的概率”。结构变化可能使旧均值失效。
