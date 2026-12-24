---
title: "Join Meshes"
description: "將多個三角網格的頂點與三角面集合併為單一 Mesh。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Operations"
order: 190
inputs:
  - name: "Meshes"
    type: "Mesh List"
    description: "欲合併的網格清單。"
outputs:
  - name: "Mesh"
    type: "Mesh"
    description: "保留原網格世界座標與可用網格屬性的合併結果。"
---

## 使用方式

收集欲一併傳遞、預覽或分析的 Mesh 後接入 Meshes。若需取得各個連通區域，再將結果接入 Disjoint Mesh。若目的為合併實體佔據空間，可使用 Mesh Union。

## 輸入限制

清單至少包含一個 Mesh。Join Meshes 會保留組件的三角面，重疊區域及重合頂點仍需依需求進行後續處理。

## 相關 Node

[Disjoint Mesh](disjoint-mesh.md)、[Mesh Union](mesh-union.md)、[Edit Mesh](edit-mesh.md)。
