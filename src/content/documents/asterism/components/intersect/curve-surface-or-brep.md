---
title: "Curve | Surface, BRep or Mesh"
description: "求曲線與 Surface、BRep 或 Mesh 的交點及連續重疊事件。"
groupId: intersect
group: Intersect
groupOrder: 52
category: "Mathematical"
order: 150
inputs:
  - name: "Curve"
    type: "Curve"
    description: "待求交的有效曲線。"
  - name: "Surface, BRep or Mesh"
    type: "Mesh, Surface or BRep"
    description: "要與曲線求交的 Surface、BRep 或 Mesh。"
  - name: "Tolerance"
    type: "Number"
    description: "幾何相交的距離容差。"
    defaultValue: "1e-07"
  - name: "Extend Line"
    type: "Boolean"
    description: "Extend Line 的布林值。"
    defaultValue: "false"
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
    description: "各事件在來源目標形體的面索引。"
  - name: "Overlap"
    type: "Boolean List"
    description: "各事件是否為重疊。"
  - name: "Contact Types"
    type: "Text List"
    description: "對應的接觸類型。"
  - name: "Face Normals"
    type: "Vector List"
    description: "Face Normals 的向量清單。"
  - name: "Curve Tangents"
    type: "Vector List"
    description: "Curve Tangents 的向量清單。"
  - name: "Overlap Curves"
    type: "Curve List"
    description: "來源曲線與目標重疊的曲線區段。"
  - name: "Overlap Domains"
    type: "Interval List"
    description: "對應的來源曲線參數區間。"
  - name: "Overlap Faces"
    type: "Number List"
    description: "重疊曲線所對應的目標面索引。"
---

## 使用方式

將 Curve 與目標 Shape 接入，利用 Points、Parameters、UV 和 Face Indices 讀取相應的接觸位置。Contact Types、Face Normals、Curve Tangents 提供各接觸事件資料；Overlap Curves、Overlap Domains、Overlap Faces 提供重疊連續區段。Extend Line 可將直線延伸至目標形體再查詢。

## 輸入限制

Tolerance 非負，Extend Line 僅適用於直線。目標面的 UV 及索引依形體類型及來源拓撲定義。

## 相關 Node

[Curve | Plane](curve-plane.md)、[Shape | Shape](shape-shape.md)、[Deconstruct BRep](../brep/deconstruct-brep.md)、[Evaluate Surface](../surface/evaluate-surface.md)。
