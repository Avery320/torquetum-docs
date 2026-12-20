---
title: "Point On Ray"
description: "以 Point ＋ Vector × Distance 建立新 Point，不先單位化 Vector。"
groupId: vector
group: Vector
groupOrder: 50
category: "Base"
order: 90
inputs:
  - name: "Point"
    type: "Point"
    description: "位移起點。"
    defaultValue: "(0, 0, 0)"
  - name: "Vector"
    type: "Vector"
    description: "三分量有限向量；未連線時使用零向量。"
    defaultValue: "[0, 0, 0]"
  - name: "Distance"
    type: "Number"
    description: "向量倍率；控制項依專案長度單位顯示。"
    defaultValue: "1 m"
outputs:
  - name: "Point"
    type: "Point"
    description: "加上向量位移後的正式 Point，可 Preview 與 Bake。"
---

## 使用方式

例如 Point 為原點、Vector 為 `[2, 0, 0]`、內部 Distance 為 3，結果是 `(6, 0, 0)`。只有使用單位向量時，Distance 才等於實際位移長度；需要時先接 Normalize。

## 輸入限制

Distance 可為負數或零，所有資料與結果須有限。零向量會保留原點，不會報成無方向錯誤；此操作也不限制在射線正方向。

## 相關 Node

[Normalize](normalize.md)、[Vector Length](vector-length.md)、[Point XYZ](../point/point-xyz.md)。
