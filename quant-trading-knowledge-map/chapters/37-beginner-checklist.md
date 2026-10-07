# 37. 初学者优先掌握的 25 个概念

返回总目录：[量化交易知识地图：概念、策略与学习路线](../README.md)

---

- [ ] Return
- [ ] Log Return
- [ ] Volatility
- [ ] CAGR
- [ ] Drawdown / MDD
- [ ] Sharpe Ratio
- [ ] Alpha
- [ ] Beta
- [ ] Correlation
- [ ] Signal
- [ ] Position
- [ ] Long / Short
- [ ] Momentum
- [ ] Trend Following
- [ ] Mean Reversion
- [ ] CTA
- [ ] Factor
- [ ] Portfolio
- [ ] Position Sizing
- [ ] Volatility Targeting
- [ ] Backtesting
- [ ] Look-Ahead Bias
- [ ] Overfitting
- [ ] Transaction Cost
- [ ] Slippage

---

## 概念详解

保留上方勾选清单；下方给出每项的含义和详细解释入口。能用自己的话解释，并算出一个简单例子后，再勾选掌握。

- **Return**：本期相对投入或期初价值的收益比例；100 变 110 是 10%。详见 [01. 市场数据与价格基础](01-market-data-and-returns.md)。
- **Log Return**：ln(本期价格 / 上期价格)，可沿时间相加；不同资产组合仍应按实际权重与简单收益记账。详见 [01. 市场数据与价格基础](01-market-data-and-returns.md)。
- **Volatility**：收益率的标准差，衡量离散程度；上涨和下跌波动都算。详见 [02. 风险与绩效指标](02-risk-and-performance.md)。
- **CAGR**：把一段净值的复合增长折算成年率；两年增长 21% 对应年化 10%。详见 [01. 市场数据与价格基础](01-market-data-and-returns.md)。
- **Drawdown / MDD**：净值相对此前最高点的跌幅 / 样本中最大跌幅；120 降到 90 是 25%。详见 [02. 风险与绩效指标](02-risk-and-performance.md)。
- **Sharpe Ratio**：平均超额收益相对其标准差的比值，衡量每单位波动对应的超额收益。详见 [02. 风险与绩效指标](02-risk-and-performance.md)。
- **Alpha**：某风险模型不能通过其因子暴露解释的平均收益部分，依赖模型与统计证据。详见 [03. Alpha、Beta 与 Benchmark](03-alpha-beta-benchmark.md)。
- **Beta**：收益对市场或指定因子的线性敏感度；1.2 是暴露系数，不是保证涨幅。详见 [03. Alpha、Beta 与 Benchmark](03-alpha-beta-benchmark.md)。
- **Correlation**：标准化线性共同变化程度，范围 −1 到 1；零相关不一定独立。详见 [14. Correlation 与 Covariance](14-correlation-covariance.md)。
- **Signal**：由数据或模型产生的交易倾向，如做多、空仓、做空或连续强度。详见 [04. Signal：交易信号](04-signals.md)。
- **Position**：实际持有数量或净值权重；做多信号本身不说明该买多少钱。详见 [05. Position 与 Position Sizing](05-position-sizing.md)。
- **Long / Short**：正方向 / 负方向头寸；多空合并仍需要检查净敞口与各类风险。详见 [06. Long、Short 与 Market Neutral](06-long-short-neutrality.md)。
- **Momentum**：研究过去表现与随后表现的关系，可看自身历史或与其他资产比较。详见 [07. CTA / Trend Following](07-cta-trend-following.md)。
- **Trend Following**：按已形成的价格方向交易，盘整时可能频繁反向触发。详见 [07. CTA / Trend Following](07-cta-trend-following.md)。
- **Mean Reversion**：研究变量偏离参考水平后恢复的倾向，需要证明关系而非只看跌得多。详见 [08. Mean Reversion：均值回归](08-mean-reversion.md)。
- **CTA**：原为商品交易顾问，在市场讨论中常指管理期货策略，范围不限于趋势跟踪。详见 [07. CTA / Trend Following](07-cta-trend-following.md)。
- **Factor**：解释共同风险或用于收益预测的特征；要区分风险因子、选股特征和已验证优势。详见 [09. Factor：因子](09-factors.md)。
- **Portfolio**：多个资产或策略及其权重的组合，收益与风险取决于持仓和共同变化。详见 [15. Portfolio：组合构建](15-portfolio.md)。
- **Position Sizing**：按资金和风险约束把信号转为实际数量或权重。详见 [05. Position 与 Position Sizing](05-position-sizing.md)。
- **Volatility Targeting**：用预计波动率调节仓位，使预计总风险接近事前目标。详见 [17. Volatility Targeting](17-volatility-targeting.md)。
- **Backtesting**：按当时信息和可执行交易规则模拟历史订单、资金、持仓与净值。详见 [18. Backtesting：回测](18-backtesting.md)。
- **Look-Ahead Bias**：历史决策使用尚不可获得的信息，例如公告之前使用财报。详见 [19. 回测最重要的偏差](19-backtest-biases.md)。
- **Overfitting**：把特定历史噪声拟合成规律，在新数据上可能失效。详见 [19. 回测最重要的偏差](19-backtest-biases.md)。
- **Transaction Cost**：手续费、执行偏离、冲击、融资等从毛收益中扣除的成本。详见 [22. Transaction Cost](22-transaction-cost.md)。
- **Slippage**：实际成交价相对明确参考价的偏离；买入从 100 到 100.05 是 5 bp 不利滑点。详见 [23. Slippage](23-slippage.md)。
