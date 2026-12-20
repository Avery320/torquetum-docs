---
title: "Point Distance"
description: "量測 Start Point 與 End Point 的三維直線距離。"
groupId: point
group: Point
groupOrder: 40
category: "Measure"
order: 30
inputs:
  - name: "Start Point"
    type: "Point"
    description: "量測起點；未連線時使用原點。"
    defaultValue: "(0, 0, 0)"
  - name: "End Point"
    type: "Point"
    description: "量測終點；未連線時使用原點。"
    defaultValue: "(0, 0, 0)"
outputs:
  - name: "Distance"
    type: "Number"
    description: "兩點間的歐氏距離，以專案長度單位輸出。"
---

## 使用方式

接入兩個 Point。兩側有多筆資料時，依分支逐項配對，較短的一側重複最後一項；不會計算所有點的兩兩組合。

兩點相同時 Distance 為 0。輸出是長度數值，不是連接兩點的 Curve；需要線段請使用 Line 2Pt。

## 範例

以同一專案單位輸入 `(0, 0, 0)` 與 `(3, 4, 0)`，Distance 為 5。

## 相關 Node

[Point XYZ](point-xyz.md)、[Closest Point Distance](closest-point-distance.md)。
