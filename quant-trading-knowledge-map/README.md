# 量化交易知识地图：概念、策略与学习路线

从 [Notion 知识地图](https://app.notion.com/p/3f24ec8269b481b79129c3bd7f60e55b?pvs=204) 导出，日期：2026-10-07。本仓库是此次导出的内容快照，后续修改不会自动同步。

> 这是一份量化交易入门知识地图。建议先建立整体框架，再逐层深入。初学阶段优先掌握：**收益与风险 → Signal → CTA → 回测 → 仓位 → Portfolio → Factor → 统计套利**。

本知识地图包含 **39 个独立章节**，涵盖概念详解、计算口径、适用条件和算例。初学者清单提供逐项释义与章节入口。可通过下方目录阅读和继续扩展。

## 章节目录

[01. 市场数据与价格基础](chapters/01-market-data-and-returns.md)

[02. 风险与绩效指标](chapters/02-risk-and-performance.md)

[03. Alpha、Beta 与 Benchmark](chapters/03-alpha-beta-benchmark.md)

[04. Signal：交易信号](chapters/04-signals.md)

[05. Position 与 Position Sizing](chapters/05-position-sizing.md)

[06. Long、Short 与 Market Neutral](chapters/06-long-short-neutrality.md)

[07. CTA / Trend Following](chapters/07-cta-trend-following.md)

[08. Mean Reversion：均值回归](chapters/08-mean-reversion.md)

[09. Factor：因子](chapters/09-factors.md)

[10. Multi-Factor：多因子](chapters/10-multi-factor.md)

[11. Statistical Arbitrage：统计套利](chapters/11-statistical-arbitrage.md)

[12. Arbitrage：套利](chapters/12-arbitrage.md)

[13. Cross-Sectional 与 Time-Series](chapters/13-cross-sectional-time-series.md)

[14. Correlation 与 Covariance](chapters/14-correlation-covariance.md)

[15. Portfolio：组合构建](chapters/15-portfolio.md)

[16. Risk Parity：风险平价](chapters/16-risk-parity.md)

[17. Volatility Targeting](chapters/17-volatility-targeting.md)

[18. Backtesting：回测](chapters/18-backtesting.md)

[19. 回测最重要的偏差](chapters/19-backtest-biases.md)

[20. In-Sample / Out-of-Sample](chapters/20-in-sample-out-of-sample.md)

[21. Walk-Forward Analysis](chapters/21-walk-forward.md)

[22. Transaction Cost](chapters/22-transaction-cost.md)

[23. Slippage](chapters/23-slippage.md)

[24. Liquidity 与 Capacity](chapters/24-liquidity-capacity.md)

[25. Market Impact](chapters/25-market-impact.md)

[26. Execution：交易执行](chapters/26-execution.md)

[27. Futures：期货](chapters/27-futures.md)

[28. Carry](chapters/28-carry.md)

[29. Options：期权](chapters/29-options.md)

[30. 时间序列](chapters/30-time-series.md)

[31. Cointegration：协整](chapters/31-cointegration.md)

[32. Regression：回归](chapters/32-regression.md)

[33. Machine Learning](chapters/33-machine-learning.md)

[34. Feature Engineering](chapters/34-feature-engineering.md)

[35. Alternative Data](chapters/35-alternative-data.md)

[36. 整体量化研究链路](chapters/36-research-workflow.md)

[37. 初学者优先掌握的 25 个概念](chapters/37-beginner-checklist.md)

[38. 推荐学习顺序](chapters/38-learning-roadmap.md)

[39. 推荐第一个完整项目](chapters/39-first-project.md)

---

## 参考资料

各子页面在相关定义旁提供来源；以下汇总便于继续阅读。算例为教学假设，学习阶段与练习由本知识地图编排。

- **风险与组合**：[CFA 风险调整绩效](https://rpc.cfainstitute.org/topics/performance-attribution/risk-adjusted-performance)、[组合风险与相关性](https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/portfolio-risk-return-part-1)、[ERC 风险贡献研究](https://www.thierry-roncalli.com/download/erc.pdf)。
- **因子与趋势**：[MSCI 因子投资](https://www.msci.com/research-and-insights/blog-post/what-is-factor-investing)、[时间序列动量原始研究](https://www.aqr.com/Insights/Research/Journal-Article/Time-Series-Momentum)、[CFTC 的 CTA 定义](https://www.cftc.gov/IndustryOversight/Intermediaries/index.htm)。
- **期货与执行**：[CME 保证金](https://www.cmegroup.com/education/courses/understanding-the-benefits-of-futures/the-benefits-of-futures-margins)、[SEC 触发订单说明](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-15)、[IB 算法订单](https://interactivebrokers.github.io/tws-api/ibalgos.html)。
- **期权**：[OIC 期权基础](https://www.optionseducation.org/optionsoverview/options-basics)、[Greeks](https://prd-web.optionseducation.org/advancedconcepts/understanding-options-greeks)。
- **统计检验**：[statsmodels ADF](https://www.statsmodels.org/stable/generated/statsmodels.tsa.stattools.adfuller.html)、[协整检验](https://www.statsmodels.org/stable/generated/statsmodels.tsa.stattools.coint.html)、[ARCH / GARCH](https://bashtage.github.io/arch/univariate/introduction.html)。
- **模型与验证**：[scikit-learn 监督学习](https://scikit-learn.org/stable/supervised_learning.html)、[泄漏与预处理](https://scikit-learn.org/stable/common_pitfalls.html)、[时序切分](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html)、[XGBoost](https://xgboost.readthedocs.io/en/stable/tutorials/model.html)、[LightGBM](https://lightgbm.readthedocs.io/en/stable/Features.html)、[Transformer 原始论文](https://arxiv.org/abs/1706.03762)。
