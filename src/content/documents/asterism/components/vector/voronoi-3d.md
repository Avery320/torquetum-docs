---
title: "Voronoi 3D"
description: "在封閉實體內建立以種子點分布決定的三維 Voronoi 分區。"
groupId: vector
group: Vector
groupOrder: 50
category: "Grid"
order: 250
inputs:
  - name: "Seeds"
    type: "Point List"
    description: "用於區域分割的三維種子點清單。"
  - name: "Solid"
    type: "BRep"
    description: "限制分區的封閉 BRep 實體。"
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
  - name: "Volumes"
    type: "Number Tree"
    description: "各分區的體積，依專案長度單位的立方輸出。"
  - name: "Seed States"
    type: "Text Tree"
    description: "各原始種子的 built、empty、merged 或 dropped 狀態。"
---

## 使用方式

將有效 BRep 與 Populate 3D 產生的點一同接入，可取得實體內各種子形成的分區。以 Weights 設定加權分區。所有輸出的分支均與原始種子對應，可依體積、重心及狀態進行篩選。

## 輸入限制

Solid 必須為有效封閉 BRep。Weights 須為空清單或數量等於 Seeds。區域外的種子會被捨棄，重合種子會合併，可能有空分區。

## 相關 Node

[Populate 3D](populate-3d.md)、[Voronoi 2D](voronoi-2d.md)、[Voronoi Structure](voronoi-structure.md)、[Volume](../brep/volume.md)。
