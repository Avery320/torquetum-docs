---
title: "Mesh Split"
description: "使用封閉 Cutter Mesh 分割封閉 Mesh，輸出核心產生的實體網格結果。"
groupId: intersect
group: Intersect
groupOrder: 52
category: "Shape"
order: 170
inputs:
  - name: "Mesh"
    type: "Mesh"
    description: "有效、封閉且定向一致的 Triangle Mesh 實體。"
  - name: "Cutter"
    type: "Mesh"
    description: "有效封閉的切割實體 Mesh。"
outputs:
  - name: "Meshes"
    type: "Mesh List"
    description: "網格分割結果；每項可包含多個不相連部分。"
---

## 使用方式

接入目標與切割實體。這是體積分割，不是以一張開放 Mesh 面作刀片，也不是輸出相交曲線。結果支援 Preview 與 Bake。

結果依上游 split 的順序輸出，不額外拆分連通元件，也不自動移除空結果；未相交時可能有空 Mesh。

## 輸入限制

只支援有效封閉、定向一致的 2-manifold Triangle Mesh。開放平面網格或退化／非流形資料可能被核心拒絕，不自動修補，也不會偷偷轉換 Surface 或 BRep。 輸出會重建三角網格，不保留原頂點索引、UV 或頂點法線。

## 相關 Node

[Split Mesh By Plane](split-mesh-by-plane.md)、[Mesh Difference](../mesh/mesh-difference.md)、[Mesh Intersection](../mesh/mesh-intersection.md)。
