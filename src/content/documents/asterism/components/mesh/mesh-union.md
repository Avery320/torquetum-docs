---
title: "Mesh Union"
description: "對同一分支的多個封閉 Mesh 做實體聯集，輸出一個 Triangle Mesh。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Boolean"
order: 170
inputs:
  - name: "Meshes"
    type: "Mesh List"
    description: "至少兩個有效封閉實體網格；每個分支獨立聯集。"
outputs:
  - name: "Result"
    type: "Mesh"
    description: "所有輸入實體的聯集，可包含多個不相連部分。"
---

## 使用方式

將多個網格放在同一分支接到 Meshes。此操作建立實體聯集，不只是把清單合併；不相交的部分也可能一起保存在單一 Mesh 結果中。

結果會重新產生 Triangle Mesh，不保留原頂點索引、UV 或儲存的頂點法線；需要面法線時可接 Face Normals。結果支援 Preview 與 Bake。

## 輸入限制

同一待處理清單至少需要兩個 Mesh，單一網格會被拒絕。所有輸入必須是封閉、定向一致、拓撲有效的 2-manifold Triangle Mesh；開放面、自交或退化網格可能回報錯誤。此節點不修補網格，也不會自動把 Surface／BRep 轉成 Mesh。

## 相關 Node

[Mesh Difference](mesh-difference.md)、[Mesh Intersection](mesh-intersection.md)、[Mesh BRep](mesh-brep.md)。
