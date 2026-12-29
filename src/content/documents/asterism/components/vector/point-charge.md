---
title: "Point Charge"
description: "由指定點建立隨距離衰減的徑向場。"
groupId: vector
group: Vector
groupOrder: 50
category: "Field"
order: 170
inputs:
  - name: "Point"
    type: "Point"
    description: "位置點。"
  - name: "Strength"
    type: "Number"
    description: "作用強度。"
    defaultValue: "1"
  - name: "Decay"
    type: "Number"
    description: "非負的距離衰減指數。"
    defaultValue: "2"
  - name: "Bounds"
    type: "BRep"
    description: "選填，限制場源作用範圍的定向 Box。"
outputs:
  - name: "Field"
    type: "Field"
    description: "可合併及求值的向量場資料。"
---

## 使用方式

以 Point 定義場源位置，Strength 控制強度及正負方向，Decay 控制距離衰減程度。可用 Bounds 將有效範圍限制在指定的 Box，輸出的 Field 接 Evaluate Field 或 Merge Fields。
