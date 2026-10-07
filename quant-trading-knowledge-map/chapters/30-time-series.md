# 30. 时间序列

返回总目录：[量化交易知识地图：概念、策略与学习路线](../README.md)

---

统计量化的重要基础。

核心概念：

- Stationarity：平稳性
- Autocorrelation：自相关
- ACF
- PACF
- AR
- MA
- ARMA
- ARIMA
- GARCH
- ADF Test

统计套利尤其需要理解 Stationarity。

---

## 概念详解

**Time Series（时间序列）** 是按时间排列的观测，顺序和时间间隔影响分析。

**Stationarity（平稳性）**：常用弱平稳定义要求均值和方差不随时间改变、协方差只依赖时间间隔。稳定均值只是条件之一，不能只看“围绕一条线波动”就判断平稳。

**Autocorrelation（自相关）**：序列与自身滞后值的相关性。**Lag（滞后）** 是相隔的期数。

**ACF（自相关函数）** 展示各滞后的相关；**PACF（偏自相关函数）** 去除中间滞后的线性影响后，衡量指定滞后与当前值的关系。

### 模型名字中的字母分别指什么

- **AR（自回归）**：当前值由若干历史值及随机误差表示。如 AR(1)：xₜ=c+φxₜ₋₁+εₜ。
- **MA（移动平均模型）**：当前值由当期和历史随机误差的线性组合表示。这里的 MA 不同于交易指标中的价格均线。
- **ARMA**：组合 AR 与 MA，常用于平稳序列。
- **ARIMA(p,d,q)**：对序列做 d 阶差分，再建 p 阶 AR、q 阶 MA。一次差分为 xₜ−xₜ₋₁，不等同于百分比收益。[statsmodels：时间序列模型与统计工具](https://www.statsmodels.org/stable/api.html)
- **GARCH**：根据过去误差平方和过去条件方差等估计随时间变化的条件波动率；重点是波动预测，不是保证价格方向可预测。[arch：ARCH / GARCH 模型](https://bashtage.github.io/arch/univariate/introduction.html)

**ADF Test（增广 Dickey–Fuller 检验）** 的原假设为存在单位根；较小 p 值支持在选定趋势项和滞后设定下拒绝它。未拒绝不等于已经证明序列非平稳。[statsmodels：ADF](https://www.statsmodels.org/stable/generated/statsmodels.tsa.stattools.adfuller.html)

### 例子

收益可能近似围绕稳定均值，但收益平方仍可能有自相关，表现为大波动常接着大波动。均值模型与波动模型回答不同问题，且结论需按资产和样本检验。
