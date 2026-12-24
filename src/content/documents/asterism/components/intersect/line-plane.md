---
title: "Line | Plane"
description: "計算直線與無限平面的交點及直線參數，並辨識共面情況。"
groupId: intersect
group: Intersect
groupOrder: 52
category: "Mathematical"
order: 60
inputs:
  - name: "Curve"
    type: "Curve"
    description: "Line 幾何。"
  - name: "Plane"
    type: "Plane"
    description: "目標無限平面。"
  - name: "Segment"
    type: "Boolean"
    description: "啟用時只接受落在原始線段上的交點。"
    defaultValue: "false"
  - name: "Tolerance"
    type: "Number"
    description: "平行時判斷是否共面的距離容差。"
    defaultValue: "1e-07"
outputs:
  - name: "Point"
    type: "Point"
    description: "交點的世界座標。"
  - name: "Parameter"
    type: "Number"
    description: "以 Line 的起點為 0、終點為 1 計算的相對參數。"
  - name: "Hit"
    type: "Boolean"
    description: "找到單一有效交點時為 true。"
  - name: "Coincident"
    type: "Boolean"
    description: "直線與平面共面時為 true。"
---

## 使用方式

將 Line 與 Plane 接入。Segment 關閉時，交點的 Parameter 可小於 0 或大於 1，代表在線段的延伸方向。Hit 為 false 且 Coincident 為 true 時代表共面，沒有唯一交點。

## 輸入限制

Curve 輸入須為 Line，Tolerance 不小於 0。平行或交點超出有限線段時可能沒有點輸出。

## 相關 Node

[Line | Line](line-line.md)、[Curve | Plane](curve-plane.md)、[Plane | Plane](plane-plane.md)。
