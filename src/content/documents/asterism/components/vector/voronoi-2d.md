---
title: "Voronoi 2D"
description: "在平面區域內依種子點建立可裁切及加權的 Voronoi 分區。"
groupId: vector
group: Vector
groupOrder: 50
category: "Grid"
order: 420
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
  - name: "Plane"
    type: "Plane"
    description: "運算所使用的參考平面。"
  - name: "Outer Radius (Auto Boundary)"
    type: "Number"
    description: "Outer Radius (Auto Boundary) 的數值，使用 Project 長度單位，至少 0。"
    defaultValue: "0"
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

接入 Seeds，可提供 Region 作為裁切邊界，或選擇 Plane 及 Outer Radius 生成自動邊界。未指定 Plane 時由來源資料取得共用平面；指定後按該平面投影種子。Weights 可建構加權分區。Cells、Centroids、Areas 及 Seed States 的分支保留種子順序。

## 輸入限制

Region 須為有效平面區域，Weights 為空或與 Seeds 數量一致。無有效分區的種子可透過對應的 Seed States 查詢。

## 相關 Node

[Populate 2D](populate-2d.md)、[Voronoi 3D](voronoi-3d.md)、[Delaunay](delaunay.md)、[Voronoi Perforate](voronoi-perforate.md)。
