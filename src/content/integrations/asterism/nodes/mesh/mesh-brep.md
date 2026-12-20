---
title: "Mesh BRep"
description: "將正式 Surface 或 BRep 已保存的網格化資料轉為獨立 Triangle Mesh。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Convert"
order: 20
inputs:
  - name: "Geometry"
    type: "Surface or BRep"
    description: "要取得保存網格的正式 Surface 或 BRep。"
outputs:
  - name: "Mesh"
    type: "Mesh"
    description: "來源模型目前保存的 Triangle Mesh 網格化結果。"
---

## 使用方式

將 Center Box 等 BRep 建構結果，或 Plane Surface 等 Surface 接入 Geometry。輸出可 Preview、Bake，並接續網格操作。

目前此轉換沿用來源已有的三角網格，沒有重新網格化或額外的精度、密度控制。後續網格運算使用的是這份離散近似資料。

## 輸入限制

只接受 Surface 或 BRep，不接受已是 Mesh 的資料或 Geometry Group。來源是開放 Surface 時，輸出通常仍是開放網格；轉成 Mesh 不代表已符合封閉流形要求。

此轉換不保留可編輯的曲面或 BRep 拓撲。需要精確幾何分析時，應繼續使用來源 Surface／BRep。

## 相關 Node

[Mesh 參數](../parameter/mesh.md)、[Mesh Project](mesh-project.md)、[Deconstruct Triangle Mesh](deconstruct-triangle-mesh.md)。
