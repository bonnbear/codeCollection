# 16. Risk Parity：风险平价

返回总目录：[量化交易知识地图：概念、策略与学习路线](../README.md)

---

Risk Parity 不是简单等金额配置，而是让不同资产对组合总风险的贡献更接近。

例如：

- 债券波动率低 → 仓位可能较大
- 股票波动率高 → 仓位可能较小

相关概念：

- Risk Contribution
- Marginal Risk Contribution
- Equal Risk Contribution

---

## 概念详解

**Risk Parity（风险平价）** 按资产对组合风险的贡献分配风险预算。**Equal Risk Contribution（ERC）** 是令各项风险贡献相等的常见形式。

采用波动率作为风险指标时，设权重向量为 w、协方差矩阵为 Σ、组合波动率为 σₚ：

$$
\sigma_p=\sqrt{w^\top\Sigma w},\quad MRC_i=\frac{(\Sigma w)_i}{\sigma_p},\quad RC_i=w_i MRC_i
$$

**Marginal Risk Contribution（MRC，边际风险贡献）** 表示保持其他权重不变时，小幅增加该资产权重对组合波动率的影响。

**Risk Contribution（RC，风险贡献）** 为权重乘边际风险贡献；各项之和等于组合波动率。相对贡献 RCᵢ/σₚ 的和为 1。[Maillard、Roncalli、Teiletche：ERC 原始研究](https://www.thierry-roncalli.com/download/erc.pdf)

### 风险平价与反波动加权

两资产不相关、波动率分别为 10% 和 20% 时，约配 2/3 与 1/3，可使风险贡献相等。

多资产存在不同相关结构时，简单按 1/波动率分配不一定达到 ERC，因为贡献还取决于协方差。低波动资产权重大也可能造成杠杆、利率或流动性集中，风险平价不能保证任何市场环境下都均衡。
