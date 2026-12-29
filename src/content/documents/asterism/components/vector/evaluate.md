---
title: "Evaluate Field"
description: "在指定位置求向量場的合成向量及大小。"
groupId: vector
group: Vector
groupOrder: 50
category: "Field"
order: 260
inputs:
  - name: "Field"
    type: "Field"
    description: "可合併及求值的向量場資料。"
  - name: "Point"
    type: "Point"
    description: "位置點。"
outputs:
  - name: "Vector"
    type: "Vector"
    description: "方向及分量向量。"
  - name: "Strength"
    type: "Number"
    description: "作用強度。"
---

## 使用方式

接入 Field 與 Point，Vector 回傳各有效場源疊加的向量，Strength 為其長度。可將向量接到 Vector Display 或其他幾何運算。
