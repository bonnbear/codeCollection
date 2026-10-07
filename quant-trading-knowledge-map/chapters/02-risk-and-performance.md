# 02. 风险与绩效指标

返回总目录：[量化交易知识地图：概念、策略与学习路线](../README.md)

---

### Volatility

波动率，用于衡量收益变化幅度。

常见：

- Historical Volatility
- Realized Volatility
- Annualized Volatility

### Drawdown

从历史高点向下亏损的幅度。

**Maximum Drawdown / MDD**：最大回撤。

### Sharpe Ratio

$$
Sharpe_{period}=\frac{\overline{r_t-r_{f,t}}}{s(r_t-r_{f,t})}
$$

这里 rₜ 为每期策略收益，r𝒻,ₜ 为同一期无风险收益，横线表示样本均值，s 表示样本标准差。该式是每期 Sharpe；年化方法和适用条件见下方详解。

### 其他绩效指标

- Sortino Ratio：只惩罚下行波动
- Calmar Ratio：年化收益 / 最大回撤
- Information Ratio：超额收益 / Tracking Error
- VaR：Value at Risk
- CVaR / Expected Shortfall：尾部风险
- Win Rate：胜率
- Profit Factor：盈利交易金额 / 亏损交易金额
- Turnover：换手率

---

## 概念详解

### 波动率与回撤：两种不同的风险

**Volatility** 通常指收益率的标准差，衡量收益围绕平均值的离散程度，同时包含上涨和下跌。它不是最大亏损预测。

- **Historical Volatility**：由过去某个窗口的收益估计，如过去 20 个交易日。
- **Realized Volatility**：由已经发生的价格变化计算；常用日内收益平方和衡量一天的已实现方差，与历史波动率存在口径交集。
- **Annualized Volatility**：把某频率的波动率折算到年度。常用日波动率 × √252，前提是采用每年 252 个观测且收益依赖结构允许这种近似；全天候市场应使用相应口径。

**Drawdown**：当前净值相对历史最高净值的下降比例。可写为 1 − 当前净值 / 历史最高净值。

**MDD**：观察区间内最大的上述比例。净值 100 → 120 → 90 → 110，最大回撤为 25%，虽然最终仍高于起点。历史 MDD 并非未来亏损上限。

### 风险调整后的收益

**Sharpe Ratio**：平均每期超额收益除以该收益序列的标准差；常见年化形式是每期 Sharpe × √每年期数。应使用同频的无风险收益，不能直接把 CAGR 与日标准差相除。[CFA：Sharpe 与 Information Ratio](https://rpc.cfainstitute.org/topics/performance-attribution/risk-adjusted-performance)

例如年化算术平均超额收益 8%、年化波动率 10%，近似 Sharpe 为 0.8。对收益有自相关的策略，平方根年化可能产生偏差。

**Sortino Ratio**：平均收益超过目标收益的部分，除以相对该目标的下行偏差。目标可为零或最低可接受收益；分母通常由所有观测中低于目标的差额平方计算，不是只挑亏损交易计算标准差。[CFA：Sortino](https://rpc.cfainstitute.org/-/media/documents/code/gips/the-sortino-ratio.pdf)

**Calmar Ratio**：常见口径为 CAGR / 正数表示的 MDD；年化 12%、最大回撤 20%，比值为 0.6。必须说明回测区间。

**Information Ratio**：平均主动收益 / 主动收益标准差，再按统一规则年化。主动收益是策略收益减基准收益。

**Tracking Error（跟踪误差）**：主动收益序列的标准差。它衡量偏离基准的幅度，不等于策略自身波动率。

### 尾部与交易统计

**VaR**：给定期间和置信度下，损失分布的分位数。例如模型的一日 95% VaR 为 2 万，表示模型下约 5% 的情形损失超过 2 万，而非最多亏 2 万。

**CVaR / Expected Shortfall（ES）**：尾部平均损失；连续分布下可理解为超过对应 VaR 后的平均损失。离散分布需按尾部分位质量计算，两种名称的具体实现也需核对。[原始研究：Expected Shortfall](https://arxiv.org/abs/cond-mat/0105191)

**Win Rate**：盈利交易数 / 纳入统计的交易数；应明确是否排除持平交易。

**Profit Factor**：盈利交易的总盈利 / 亏损交易总亏损的绝对值。它与平均盈亏比不同。

**Turnover（换手率）**：期间交易规模相对组合规模；常见单边口径是 Σ\|权重变化\| / 2，另有双边口径。必须注明定义。

### 为什么不能只看胜率

10 笔交易，8 笔各赚 100、2 笔各亏 500：胜率 80%，总计亏 200，Profit Factor 为 0.8。评价策略应同时看收益、回撤、尾部风险和成本。
