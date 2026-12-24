---
title: "Voronoi 2D"
description: "在平面區域內依種子點建立可裁切及加權的 Voronoi 分區。"
groupId: vector
group: Vector
groupOrder: 50
category: "Grid"
order: 240
inputs:
  - name: "Seeds"
    type: "Point List"
    description: "用於區域分割的種子點清單。"
  - name: "Region"
    type: "Curve, Surface or single-face BRep"
    description: "選用的平面區域，其外框及孔洞將限制分區範圍。省略時由種子點推導平面與延伸後的矩形區域。"
  - name: "Weights"
    type: "Number List"
    description: "選用的加權 Voronoi 數值，每個種子對應一個面積權重。空清單使用一般 Voronoi。"
    defaultValue: "[]"
outputs:
  - name: "Cells"
    type: "Surface Tree"
    description: "每個原始種子點對應的裁切曲面分支，可能包含多張面或為空。"
  - name: "Centroids"
    type: "Point Tree"
    description: "每個種子分區的重心分支。無有效分區時不產生重心。"
  - name: "Areas"
    type: "Number Tree"
    description: "各種子分區的總面積，按原始種子順序分支。"
  - name: "Seed States"
    type: "Text Tree"
    description: "各原始種子的 built、empty、merged 或 dropped 狀態。"
---

## 使用方式

將 Populate 2D 的 Population 及其 Region 接入，即可建立裁切後的 Voronoi 分區。若不指定 Region，節點由共面種子建立帶有邊界留量的矩形。使用 Weights 可建立加權分區，調整各種子的相對影響範圍。Cells、Centroids、Areas 及 Seed States 的分支保持原始種子順序，便於後續配對。

## 輸入限制

Region 必須為有效平面區域。未指定 Region 時種子需可置於共用平面。Weights 須為空清單或與種子數相同。區域外的種子會被捨棄，重合種子會合併，對應分支仍可透過 Seed States 查詢。

## 相關 Node

[Populate 2D](populate-2d.md)、[Voronoi 3D](voronoi-3d.md)、[Delaunay](delaunay.md)、[Voronoi Perforate](voronoi-perforate.md)。
