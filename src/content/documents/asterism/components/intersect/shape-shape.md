---
title: "Shape | Shape"
description: "計算兩個原生 Surface 或 BRep 之間的剖交曲線與交點。"
groupId: intersect
group: Intersect
groupOrder: 52
category: "Mathematical"
order: 160
inputs:
  - name: "Shape A"
    type: "Surface or BRep"
    description: "參與求交的第一個 Surface 或 BRep。"
  - name: "Shape B"
    type: "Surface or BRep"
    description: "參與求交的第二個 Surface 或 BRep。"
  - name: "Tolerance"
    type: "Number"
    description: "剖交運算的幾何容差。"
    defaultValue: "1e-07"
outputs:
  - name: "Curves"
    type: "Curve List"
    description: "正式的相交曲線清單。"
  - name: "Points"
    type: "Point List"
    description: "相交運算得到的點清單。"
---

## 使用方式

將兩張相交曲面、或曲面與實體接入，即可取得交界曲線。可把曲線接到 Split Surface 使用。需要計算兩個實體共有的體積時，可改用 Solid Intersection。

## 輸入限制

Tolerance 不小於 0。幾何須具有可重建的原生形狀，沒有交集時輸出可能為空。

## 相關 Node

[Curve | Surface, BRep or Mesh](curve-surface-or-brep.md)、[Split Surface](../surface/split-surface.md)、[Solid Intersection](../brep/solid-intersection.md)。
