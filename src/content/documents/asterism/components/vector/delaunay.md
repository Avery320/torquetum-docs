---
title: "Delaunay"
description: "依平面種子點建立 Delaunay 三角剖分或加權正則三角剖分。"
groupId: vector
group: Vector
groupOrder: 50
category: "Grid"
order: 260
inputs:
  - name: "Seeds"
    type: "Point List"
    description: "用於剖分的種子點清單。"
  - name: "Region"
    type: "Curve, Surface or single-face BRep"
    description: "選用的平面區域，省略時由種子點建立含留量的矩形範圍。"
  - name: "Weights"
    type: "Number List"
    description: "選用的面積權重，每個種子一個。"
    defaultValue: "[]"
  - name: "Output"
    type: "Text"
    description: "指定輸出獨立三角曲面、邊或合併三角網格。"
    defaultValue: "Triangles"
    options: "Triangles / Edges / Mesh。接線值依序為 triangles / edges / mesh。"
outputs:
  - name: "Triangles"
    type: "Surface Tree"
    description: "Triangles 模式產生的三角曲面，每個片段一個分支。"
  - name: "Mesh"
    type: "Mesh"
    description: "Mesh 模式中將三角剖分結果形成 Mesh。"
  - name: "Edges"
    type: "Curve Tree"
    description: "Edges 模式產生的剖分邊，每條邊一個分支。"
  - name: "Seed Indices"
    type: "Number Tree"
    description: "各剖分片段對應的原始種子索引，三角形對應三個，邊對應兩個。"
  - name: "Seed States"
    type: "Text List"
    description: "各原始種子的分類狀態清單。"
---

## 使用方式

將共面種子接入 Seeds，依 Output 選擇 Triangles、Edges 或 Mesh。使用 Mesh 時可接入 Mesh Topology。使用 Triangles 或 Edges 時，可配合 Seed Indices 查詢每個片段的原始種子。每次僅產生選定模式的幾何輸出。

## 輸入限制

Region 使用有效平面區域，未接入時 Seeds 需可置於共用平面。Weights 須為空或與種子數一致。種子數、分布或裁切區域不足以形成有效剖分時可能輸出空結果。

## 相關 Node

[Voronoi 2D](voronoi-2d.md)、[Populate 2D](populate-2d.md)、[Mesh Topology](../mesh/mesh-topology.md)。
