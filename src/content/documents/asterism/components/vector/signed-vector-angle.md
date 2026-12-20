---
title: "Signed Vector Angle"
description: "依 Reference 與 A × B 的側向關係，輸出 0～360 度形式的方向角。"
groupId: vector
group: Vector
groupOrder: 50
category: "Angles"
order: 150
inputs:
  - name: "A"
    type: "Vector"
    description: "第一個有限向量。"
    defaultValue: "[0, 0, 0]"
  - name: "B"
    type: "Vector"
    description: "第二個有限向量。"
    defaultValue: "[0, 0, 0]"
  - name: "Reference"
    type: "Vector"
    description: "用於判斷旋轉側向的參考向量。"
    defaultValue: "[0, 0, 1]"
outputs:
  - name: "Angle"
    type: "Number"
    description: "介於 0 至 360 度的方向角。"
---

## 使用方式

先計算 A、B 的三維夾角，再以 `Reference·(A×B)` 判斷側向。正值時取夾角，否則取 `360 − 夾角`。以 +Z 為 Reference，+X 到 +Y 為 90，+Y 到 +X 為 270。

## 輸入限制

A、B 需非零且資料有限。不會先將 A、B 投影至 Reference 的垂直平面。建議使用有效非零參考方向。

側向內積為 0 也會走 360 減夾角的分支，因此同方向非零向量目前會得到 360，而不是自動歸零。不要將此節點當成會回傳負角度的運算。

## 相關 Node

[Vector Angle](vector-angle.md)、[Cross Product](cross-product.md)。
