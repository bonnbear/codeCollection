# 26. Execution：交易执行

返回总目录：[量化交易知识地图：概念、策略与学习路线](../README.md)

---

策略产生“买 100 万股”的指令后，还需要决定如何成交。

订单：

- Market Order
- Limit Order
- Stop Order

执行算法：

- VWAP
- TWAP
- POV
- Implementation Shortfall

执行也是专业量化的重要组成部分。

---

## 概念详解

**Execution（执行）** 把目标仓位转为真实订单和成交，需要在价格、完成速度、冲击和未成交风险之间取舍。

### 三种基础订单

- **Market Order（市价单）**：以当前可用报价尽快成交，价格不保证，极端情况下也可能无法立即完成。
- **Limit Order（限价单）**：买入不高于限价，卖出不低于限价；控制价格但不保证成交。
- **Stop Order（止损触发单）**：达到触发条件后转为市价单；触发价不是保证成交价。Stop-Limit 触发后转限价单，还可能完全不成交。[SEC：Stop 与 Stop-Limit](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-15)

### 常用执行算法

- **VWAP（成交量加权平均价）**：Σ(成交价×成交量)/Σ成交量。VWAP 算法通常参照市场量的时间分布安排订单，争取接近相应区间的 VWAP，并非保证得到该价格。
- **TWAP（时间加权平均价）**：按相近时间间隔拆分订单，通常用较均匀的交易节奏，容易理解但不一定匹配市场量分布。
- **POV（Percentage of Volume）**：按实际市场成交量的一定比例参与，比如市场每成交 1 万股，目标参与 500 股。
- **Implementation Shortfall（执行落差）**：实际执行结果相对决策时理想组合的损失，包含成交价格差、费用和未成交机会成本；同名算法通常平衡冲击与拖延风险。[IB：算法订单说明](https://interactivebrokers.github.io/tws-api/ibalgos.html)

### 使用例子

目标 1 万股、1 小时执行：TWAP 可分 12 次每 5 分钟处理；VWAP 根据预计各时段量分配；POV 随实际成交量变化。任何方式都需明确截止时间和未成交剩余量如何处理。
