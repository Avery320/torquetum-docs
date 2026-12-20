---
title: "Normalize"
description: "將非零 Vector 除以自身長度，得到同方向的單位向量。"
groupId: vector
group: Vector
groupOrder: 50
category: "Base"
order: 110
inputs:
  - name: "Vector"
    type: "Vector"
    description: "三分量有限向量；未連線時使用零向量。"
    defaultValue: "[0, 0, 0]"
outputs:
  - name: "Vector"
    type: "Vector"
    description: "單位向量；長度小於或等於 1e-8 時該項沒有輸出。"
---

## 使用方式

例如 `[3, 0, 0]` 轉為 `[1, 0, 0]`。需要固定長度的位移時，可先 Normalize，再以 Multiply Vector 調整長度。

## 輸入限制

長度小於或等於 1e-8 的向量沒有輸出，因此預設零向量也沒有輸出。多筆資料中的無結果項目會被略過，不保留佔位值。

除 Point On Ray 輸出 Point 外，這些向量運算本身不提供幾何 Preview 或 Bake。

## 相關 Node

[Vector Length](vector-length.md)、[Multiply Vector](multiply-vector.md)、[Point On Ray](point-on-ray.md)。
