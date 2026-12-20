---
title: "Vector Length"
description: "計算 Vector 的歐氏長度，輸出一般 Number。"
groupId: vector
group: Vector
groupOrder: 50
category: "Base"
order: 120
inputs:
  - name: "Vector"
    type: "Vector"
    description: "三分量有限向量；未連線時使用零向量。"
    defaultValue: "[0, 0, 0]"
outputs:
  - name: "Length"
    type: "Number"
    description: "√(X² + Y² + Z²)，零向量為 0。"
---

## 使用方式

例如 `[3, 4, 0]` 的 Length 為 5。節點沒有專案長度換算控制，輸出依向量本身的分量解讀，不會自動帶入 m／cm／mm 顯示倍率。

## 輸入限制

輸入與計算結果須有限。這不是量測兩個 Point 的距離，需要兩點距離時使用 Point Distance。

## 相關 Node

[Normalize](normalize.md)、[Point Distance](../point/point-distance.md)。
