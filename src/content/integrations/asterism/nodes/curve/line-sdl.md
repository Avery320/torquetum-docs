---
title: "Line SDL"
description: "從起點沿指定方向建立固定長度的線段。"
groupId: curve
group: Curve
groupOrder: 46
category: "Create"
order: 15
inputs:
  - name: "Start"
    type: "Point"
    description: "線段起點。"
    defaultValue: "(0, 0, 0)"
  - name: "Direction"
    type: "Vector"
    description: "非零向量。節點先取單位方向，再套用長度。"
    defaultValue: "(1, 0, 0)"
  - name: "Length"
    type: "Number"
    description: "帶正負號的長度，使用專案長度單位。負值沿反方向建立線段。"
    defaultValue: "1 m"
outputs:
  - name: "Line"
    type: "Curve"
    description: "可接入後續 Curve 操作的直線。"
---

## 使用方式

將 [Unit Z](../vector/unit-z.md) 接到 Direction，並輸入 Length，可建立鉛直線段。Direction 和 Length 都必須非零。
