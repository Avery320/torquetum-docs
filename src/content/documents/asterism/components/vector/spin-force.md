---
title: "Spin Force"
description: "以平面原點及法向為軸建立切向旋轉場。"
groupId: vector
group: Vector
groupOrder: 50
category: "Field"
order: 200
inputs:
  - name: "Plane"
    type: "Plane"
    description: "運算所使用的參考平面。"
  - name: "Strength"
    type: "Number"
    description: "作用強度。"
    defaultValue: "1"
  - name: "Radius"
    type: "Number"
    description: "半徑，使用 Project 長度單位，至少 0。"
    defaultValue: "1"
  - name: "Decay"
    type: "Number"
    description: "Decay 的數值，至少 0。"
    defaultValue: "2"
  - name: "Bounds"
    type: "BRep"
    description: "限制有效範圍的邊界。"
outputs:
  - name: "Field"
    type: "Field"
    description: "可合併及求值的向量場資料。"
---

## 使用方式

Plane 定義旋轉中心與軸，Strength 控制方向及強度，Radius 和 Decay 控制徑向變化。可接 Field Line 觀察沿旋轉場的路徑。

## 輸入限制

Radius 須為正數，Decay 非負。
