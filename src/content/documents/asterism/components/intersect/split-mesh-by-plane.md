---
title: "Split Mesh By Plane"
description: "以自訂 Plane 將封閉 Mesh 分為兩側的實體網格結果。"
groupId: intersect
group: Intersect
groupOrder: 52
category: "Shape"
order: 180
inputs:
  - name: "Mesh"
    type: "Mesh"
    description: "有效、封閉且定向一致的 Triangle Mesh 實體。"
  - name: "Plane"
    type: "Plane"
    description: "切割平面，必須明確接入，沒有預設 World XY。"
outputs:
  - name: "Meshes"
    type: "Mesh List"
    description: "平面兩側的核心分割結果，不額外分解連通元件或過濾空 Mesh。"
---

## 使用方式

Plane 原點決定切割位置，Normal 決定側向；可以使用 XY／XZ／YZ Plane 或 Construct Plane。專案將 Plane 轉成原生法線與偏移，不另寫切割演算法。

輸出是 Mesh，而非切片輪廓；可 Preview 與 Bake。未相交時某側可能為空，不保證清單每項都有可見幾何。

## 輸入限制

需要有效封閉、定向一致的 2-manifold Triangle Mesh。切割位置須接入 Plane 或 Point，後者會以該點為原點並採世界 XY 軸。輸出為重新建立的三角網格。

## 相關 Node

[Construct Plane](../plane/construct-plane.md)、[Trim Mesh By Plane](trim-mesh-by-plane.md)、[Mesh Slice](mesh-slice.md)。
