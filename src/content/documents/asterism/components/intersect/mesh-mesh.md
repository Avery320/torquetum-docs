---
title: "Mesh | Mesh"
description: "求得兩個三角網格的幾何相交折線。"
groupId: intersect
group: Intersect
groupOrder: 52
category: "Mathematical"
order: 150
inputs:
  - name: "Mesh A"
    type: "Mesh"
    description: "第一個三角網格。"
  - name: "Mesh B"
    type: "Mesh"
    description: "第二個三角網格。"
  - name: "Tolerance"
    type: "Number"
    description: "合併相交線段及判定交界的幾何容差。"
    defaultValue: "1e-07"
outputs:
  - name: "Curves"
    type: "Curve List"
    description: "由三角面交界形成的開放或封閉折線清單。"
---

## 使用方式

將兩組可能相交的 Mesh 接入即可預覽交界路徑。支援開放網格的三角面交界。若要取得封閉實體交集的 Mesh，可使用 Mesh Intersection。

## 輸入限制

Tolerance 不小於 0，來源 Mesh 須具有可供求交的三角面。

## 相關 Node

[Mesh Intersection](../mesh/mesh-intersection.md)、[Mesh | Ray](mesh-ray.md)、[Shape | Shape](shape-shape.md)。
