---
title: "Area"
description: "計算封閉平面曲線、Surface、BRep 或 Mesh 的面積與面積重心。"
groupId: surface
group: Surface
groupOrder: 48
category: "Analysis"
order: 340
inputs:
  - name: "Geometry"
    type: "Curve, Surface, BRep or Mesh"
    description: "有效封閉平面曲線、曲面、BRep 或三角網格。"
outputs:
  - name: "Area"
    type: "Number"
    description: "面積總和，依專案以 m²、cm² 或 mm² 輸出。"
  - name: "Centroid"
    type: "Point"
    description: "按面積加權的重心位置。"
---

## 使用方式

封閉平面曲線以所界定的平面區域計算面積。Surface 與 BRep 使用正式幾何的面積，Mesh 則依三角面計算總面積，包含開放網格。

例如 mm 專案內邊長 10 mm 的平面正方形會輸出 100，對應 100 mm²。Centroid 可 Preview 與 Bake。

## 輸入限制

曲線需封閉、共面並形成有效區域，其他來源需具有有效正面積。BRep 或 Mesh 結果為各面面積總和，重疊區域應先依需求合併。

## 相關 Node

[Boundary Surface](boundary-surface.md)、[Mesh Topology](../mesh/mesh-topology.md)、[Volume](../brep/volume.md)。
