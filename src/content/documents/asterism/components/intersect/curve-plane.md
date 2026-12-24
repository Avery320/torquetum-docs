---
title: "Curve | Plane"
description: "尋找原生曲線與指定無限平面的相交或重疊事件。"
groupId: intersect
group: Intersect
groupOrder: 52
category: "Mathematical"
order: 120
inputs:
  - name: "Curve"
    type: "Curve"
    description: "要與平面求交的有效曲線。"
  - name: "Plane"
    type: "Plane"
    description: "與曲線求交的 Plane。"
  - name: "Tolerance"
    type: "Number"
    description: "相交判定的幾何容差。"
    defaultValue: "1e-07"
outputs:
  - name: "Points"
    type: "Point List"
    description: "交點清單。"
  - name: "Parameters"
    type: "Number List"
    description: "各交點對應的曲線參數。"
  - name: "Overlap"
    type: "Boolean List"
    description: "各事件是否屬於重疊。"
---

## 使用方式

將曲線與 Plane 接入即可找出穿越平面的位置。使用 Parameters 取得曲線上的對應位置。當曲線與平面存在共面區段時，可依 Overlap 判斷該事件。

## 輸入限制

Tolerance 不小於 0。若沒有相交事件，會輸出空清單。

## 相關 Node

[Line | Plane](line-plane.md)、[Curve | Surface or BRep](curve-surface-or-brep.md)、[Shatter](../curve/shatter.md)。
