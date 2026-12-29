---
title: "Mesh Topology"
description: "分析三角網格的拓撲、鄰接關係、連通性與封閉狀態。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Get"
order: 250
inputs:
  - name: "Mesh"
    type: "Mesh"
    description: "待分析的三角網格。"
outputs:
  - name: "Topology Vertices"
    type: "Point List"
    description: "按位置整合重合頂點後的拓撲頂點集合。"
  - name: "Edges"
    type: "Index Pair List"
    description: "每條拓撲邊的兩個頂點索引。"
  - name: "Draw Triangles"
    type: "Value List"
    description: "底層離散三角面的拓撲索引資料。"
  - name: "Faces"
    type: "Value List"
    description: "各邏輯三角面或四邊面的拓撲頂點索引。"
  - name: "Face Edges"
    type: "Number Tree"
    description: "每個面的邊索引分支。"
  - name: "Edge Faces"
    type: "Number Tree"
    description: "每條邊相鄰的面索引分支。"
  - name: "Vertex Edges"
    type: "Number Tree"
    description: "每個拓撲頂點相接的邊索引分支。"
  - name: "Vertex Faces"
    type: "Number Tree"
    description: "每個拓撲頂點相接的面索引分支。"
  - name: "Components"
    type: "Number Tree"
    description: "以共用邊相連的面索引集合，每個連通區域一個分支。"
  - name: "Invalid Faces"
    type: "Number List"
    description: "重複或退化三角面的面索引。"
  - name: "Non-manifold Vertices"
    type: "Number List"
    description: "鄰接面無法形成有效單一扇區的拓撲頂點索引。"
  - name: "Closed"
    type: "Boolean"
    description: "網格為有效流形且所有邊皆由兩面共用時為 true。"
  - name: "Manifold"
    type: "Boolean"
    description: "網格沒有非法面或非流形頂點及邊時為 true。"
  - name: "Oriented"
    type: "Boolean"
    description: "共用邊的相鄰面繞序一致時為 true。"
---

## 使用方式

將 Mesh 接入後，利用 Face Edges、Edge Faces、Vertex Edges 與 Vertex Faces 查詢相鄰關係。使用 Components 檢查網格分成幾個連通區域。進行實體網格運算前，可先確認 Closed、Manifold 和 Oriented。

Faces 表示邏輯三角或四邊面，Draw Triangles 表示離散渲染用三角面。Face Edges、Edge Faces 與 Vertex Faces 依邏輯面的索引查詢。

## 輸入限制

索引從 0 開始。拓撲頂點索引對應 Topology Vertices，面索引對應邏輯三角或四邊面。Oriented 表示局部繞序一致，仍需依模型確認整體法向方向。

## 相關 Node

[Mesh Edges](mesh-edges.md)、[Edit Mesh](edit-mesh.md)、[Disjoint Mesh](disjoint-mesh.md)。
