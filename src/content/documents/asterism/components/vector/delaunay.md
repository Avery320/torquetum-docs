---
title: "Delaunay"
description: "依平面投影建立 Delaunay 剖分，輸出幾何、原始索引及鄰接關係。"
groupId: vector
group: Vector
groupOrder: 50
category: "Grid"
order: 460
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
  - name: "Plane"
    type: "Plane"
    description: "運算所使用的參考平面。"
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
  - name: "Adjacent Seeds"
    type: "Number Tree"
    description: "各種子對應的相鄰原始種子索引分支。"
  - name: "Seed States"
    type: "Text List"
    description: "各原始種子的分類狀態清單。"
---

## 使用方式

將 Seeds 接入，可指定 Region、Weights 或 Plane。Output 選 Triangles、Edges 或 Mesh。平面剖分以投影種子位置求拓撲，Mesh 模式可以保留原始點的高度。Seed Indices 和 Adjacent Seeds 供來源及近鄰關係查詢。

## 輸入限制

Region 若有提供需為有效平面區域，Weights 須為空或與種子數一致。投影點分布需足以形成有效剖分。

## 相關 Node

[Voronoi 2D](voronoi-2d.md)、[Populate 2D](populate-2d.md)、[Mesh Topology](../mesh/mesh-topology.md)。
