# 17. Volatility Targeting

返回总目录：[量化交易知识地图：概念、策略与学习路线](../README.md)

---

设定目标组合波动率，例如：

```text
目标年化波动率 = 10%
```

市场波动上升：

```text
降低仓位
```

市场波动下降：

```text
提高仓位
```

基本思想：

$$
Position \propto \frac{1}{Volatility}
$$

---

## 概念详解

**Volatility Targeting（目标波动率）** 是根据事前估计的组合波动率，调整整体风险敞口，使预计波动率接近某个目标。

简化缩放系数为：目标波动率 / 当前预计波动率。两者必须来自同一频率和年度口径；缩放通常假设基础仓位结构不变且现金影响可近似忽略。

### 算例

基础组合预计年化波动率 20%，目标 10%，把基础仓位乘 0.5；若预计波动率变为 5%，理论系数为 2，意味着可能需要杠杆，因此必须受上限约束。

**Volatility Estimate（波动率估计）** 可用滚动历史窗口，或 **EWMA（指数加权移动平均）** 等让近期数据权重更高的方法。

**Leverage Cap（杠杆上限）**、**Volatility Floor（波动率下限）** 防止估计波动极低时仓位过大；还可设置调整频率和缓冲阈值减少换手。

### 与 ATR、风险平价的区别

ATR 是价格波幅度量；风险平价决定各资产风险如何分配；目标波动率通常调节整个组合的总风险水平。三者可以同时使用，但需要解释每一层的职责。

目标波动率是事前目标，突然跳空或估计失准会使实际波动超过目标。[CME：仓位与风险管理](https://www.cmegroup.com/education/courses/things-to-know-before-trading-cme-futures/position-and-risk-management)
