---
title: "Join Meshes"
description: "將多個 Mesh 合併為單一 Mesh，保留各來源的邏輯面及可用屬性。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Operations"
order: 320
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

清單至少包含一個 Mesh。Join Meshes 保留組件的面及可用頂點色彩，重疊區域與重合頂點可依需要另行處理。

## 相關 Node

[Disjoint Mesh](disjoint-mesh.md)、[Mesh Union](mesh-union.md)、[Edit Mesh](edit-mesh.md)。
