---
title: "Voronoi 3D"
description: "在封閉實體內建立以種子點分布決定的三維 Voronoi 分區。"
groupId: vector
group: Vector
groupOrder: 50
category: "Grid"
order: 430
inputs:
  - name: "Seeds"
    type: "Point List"
    description: "用於區域分割的三維種子點清單。"
  - name: "Bounding Solid"
    type: "BRep"
    description: "界定運算範圍的封閉實體。"
  - name: "Weights"
    type: "Number List"
    description: "選用的面積權重清單，與種子一一對應。"
    defaultValue: "[]"
outputs:
  - name: "Cells"
    type: "BRep Tree"
    description: "各種子對應的裁切 BRep 分區，每個種子一個分支。"
  - name: "Centroids"
    type: "Point Tree"
    description: "各種子分區的體積重心，無有效分區時不產生重心。"
  - name: "Touches Boundary"
    type: "Boolean Tree"
    description: "各分片與裁切實體邊界接觸的布林結果。"
  - name: "Volumes"
    type: "Number Tree"
    description: "各分區的體積，依專案長度單位的立方輸出。"
  - name: "Seed States"
    type: "Text Tree"
    description: "各原始種子的 built、empty、merged 或 dropped 狀態。"
---

## 使用方式

將 Seeds 接入，亦可指定封閉 Bounding Solid 作為裁切實體；未接入時由點分布建立帶留量的包圍盒。Weights 控制加權分區，Touches Boundary 表示各分片是否接觸外部裁切邊界。

## 輸入限制

Bounding Solid 若有提供須為有效封閉 BRep。Weights 為空或與 Seeds 數目一致。無效、重合或區域外種子可能有空分區。

## 相關 Node

[Populate 3D](populate-3d.md)、[Voronoi 2D](voronoi-2d.md)、[Voronoi Structure](voronoi-structure.md)、[Volume](../brep/volume.md)。
