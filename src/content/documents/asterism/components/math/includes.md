---
title: "Includes"
description: "檢查數值是否落在區間內，並計算數值到區間的距離。"
groupId: math
group: Math
groupOrder: 60
category: "Domain"
order: 240
inputs:
  - name: "Value"
    type: "Number"
    description: "要判斷的有限數值。"
    defaultValue: "0.5"
  - name: "Domain"
    type: "Interval"
    description: "包含端點的測試區間，可反向。"
    defaultValue: "[0, 1]"
outputs:
  - name: "Includes"
    type: "Boolean"
    description: "位於區間內或端點上時為 True。"
  - name: "Deviation"
    type: "Number"
    description: "到區間的距離，區間內為零。"
---

以 `[2, 8]` 為例，`8` 已包含在區間內。輸入 `10` 時 Includes 為 False，Deviation 為 `2`。區間可由 [Construct Domain](../parameter/construct-domain.md) 或 [Bounds](bounds.md) 提供。
