---
title: "Curve | Surface or BRep"
description: "分析曲線與原生 Surface 或 BRep 各面的相交事件。"
groupId: intersect
group: Intersect
groupOrder: 52
category: "Mathematical"
order: 130
inputs:
  - name: "Curve"
    type: "Curve"
    description: "待求交的有效曲線。"
  - name: "Surface or BRep"
    type: "Surface or BRep"
    description: "與曲線求交的原生曲面或 BRep。"
  - name: "Tolerance"
    type: "Number"
    description: "幾何相交的距離容差。"
    defaultValue: "1e-07"
outputs:
  - name: "Points"
    type: "Point List"
    description: "各相交事件對應的點。"
  - name: "Parameters"
    type: "Number List"
    description: "對應的曲線參數，按曲線參數遞增排列。"
  - name: "UV"
    type: "UV List"
    description: "交點在對應目標面上的 UV 座標。"
  - name: "Face Indices"
    type: "Number List"
    description: "相交的來源面索引，從 0 開始。"
  - name: "Overlap"
    type: "Boolean List"
    description: "各事件是否為重疊。"
---

## 使用方式

例如以穿過 BRep 的曲線取得進出位置。相同索引的 Point、Parameters、UV、Face Indices、Overlap 指向同一事件。若交點落在兩面的共用邊界，會依曲線參數及距離容差整合重複事件。可透過 Face Indices 找到事件對應的面。

## 輸入限制

Tolerance 不小於 0，目標須可重建為原生 Surface 或 BRep。

## 相關 Node

[Curve | Plane](curve-plane.md)、[Shape | Shape](shape-shape.md)、[Deconstruct BRep](../brep/deconstruct-brep.md)、[Evaluate Surface](../surface/evaluate-surface.md)。
