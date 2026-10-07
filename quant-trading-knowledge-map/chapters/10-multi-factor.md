# 10. Multi-Factor：多因子

返回总目录：[量化交易知识地图：概念、策略与学习路线](../README.md)

---

实际策略通常会综合多个因子。

例如：

$$
Score = 0.3 Value + 0.3 Momentum + 0.2 Quality + 0.2 LowVol
$$

重要概念：

- Factor Exposure
- Factor Return
- IC
- Rank IC
- ICIR
- Standardization
- Winsorization
- Neutralization
- Factor Decay

---

## 概念详解

**Multi-Factor** 将多个因子信息合成分数或组合。先统一尺度和方向，再讨论权重；原始 PE、ROE 和收益率不能直接相加。

- **Standardization（标准化）**：如同日横截面上用 (因子值−均值)/标准差转成 Z-score。
- **Winsorization（缩尾）**：把极端值截到指定分位点或稳健阈值，降低极少数异常值影响；不是直接删除整只股票。
- **Neutralization（中性化）**：通过回归或分组方法削弱行业、规模等已知暴露。例：把原始因子对行业和市值回归，使用残差；中性化后的因子还需检验预测能力。
- **Factor Exposure（因子暴露）**：资产或组合对某因子的加载程度，如组合标准化价值分数较高。
- **Factor Return（因子收益）**：可指因子多空组合收益，也可指横截面回归估计的因子收益；须说明口径。
- **IC（信息系数）**：同一时点因子值与随后指定持有期收益的横截面相关系数。
- **Rank IC**：上述两者排序之间的 Spearman 相关，更侧重名次关系。
- **ICIR**：通常为时间序列 IC 均值 / IC 标准差；是否年化、怎样年化必须注明，重叠持有期还会造成自相关。
- **Factor Decay（衰减）**：预测效果随持有期、信号年龄或市场环境改变而减弱，需要分别检查。

### 合成分数算例

已标准化且统一“越大越好”的 Value=1、Momentum=0.5、Quality=0.2、LowVol=−0.3，则原示例分数为 0.3+0.15+0.04−0.06=0.43。

IC 高不等于能赚钱：还要看换手、成本、可交易性和风险暴露。权重应在训练 / 验证区间确定，再检验样本外表现。[MSCI：多因子组合选择](https://www.msci.com/research-and-insights/blog-post/selecting-the-blend-of-factor-indexes)
