---
title: "Dot Product"
description: "計算 A 與 B 的內積，輸出一個數值。"
groupId: vector
group: Vector
groupOrder: 50
category: "Base"
order: 70
inputs:
  - name: "A"
    type: "Vector"
    description: "第一個有限向量。"
    defaultValue: "[0, 0, 0]"
  - name: "B"
    type: "Vector"
    description: "第二個有限向量。"
    defaultValue: "[0, 0, 0]"
outputs:
  - name: "Number"
    type: "Number"
    description: "A.x×B.x + A.y×B.y + A.z×B.z。"
---

## 使用方式

兩向量垂直時內積為 0；同向或反向時符號不同。此節點不先單位化，因此結果也受兩向量長度影響。

需要夾角請使用 Vector Angle。輸入與結果必須有限，零向量可參與內積。

## 相關 Node

[Cross Product](cross-product.md)、[Vector Angle](vector-angle.md)、[Normalize](normalize.md)。
