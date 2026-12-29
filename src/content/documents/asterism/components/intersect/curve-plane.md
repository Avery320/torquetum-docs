---
title: "Curve | Plane"
description: "尋找原生曲線與指定無限平面的相交或重疊事件。"
groupId: intersect
group: Intersect
groupOrder: 52
category: "Mathematical"
order: 140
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
  - name: "Contact Types"
    type: "Text List"
    description: "各交會事件的接觸類型。"
  - name: "Face Normals"
    type: "Vector List"
    description: "Face Normals 的向量清單。"
  - name: "Curve Tangents"
    type: "Vector List"
    description: "Curve Tangents 的向量清單。"
  - name: "Overlap Curves"
    type: "Curve List"
    description: "位於平面上的重疊曲線段。"
  - name: "Overlap Domains"
    type: "Interval List"
    description: "各重疊曲線在來源曲線的域區間。"
  - name: "Overlap Faces"
    type: "Number List"
    description: "各重疊事件的來源面索引資料。"
---

## 使用方式

將曲線與 Plane 接入即可找出穿越平面的位置。使用 Parameters 取得曲線上的對應位置。當曲線與平面存在共面區段時，可依 Overlap 判斷該事件。

Contact Types、Face Normals 和 Curve Tangents 描述個別接觸事件。Overlap Curves 及 Overlap Domains 另輸出重疊的連續區段及參數區間。

## 輸入限制

Tolerance 不小於 0。若沒有相交事件，會輸出空清單。

## 相關 Node

[Line | Plane](line-plane.md)、[Curve | Surface, BRep or Mesh](curve-surface-or-brep.md)、[Shatter](../curve/shatter.md)。
