---
title: "Mesh Difference"
description: "先分別聯集 Meshes A 與 Meshes B，再從 A 的實體範圍扣除 B。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Boolean"
order: 100
inputs:
  - name: "Meshes A"
    type: "Mesh List"
    description: "非空的主體網格集合。"
  - name: "Meshes B"
    type: "Mesh List"
    description: "非空的扣除網格集合。"
outputs:
  - name: "Result"
    type: "Mesh"
    description: "A 聯集減去 B 聯集後的網格。"
---

## 使用方式

每個分支先分別合併 A、B 集合，再計算 `Union(A) − Union(B)`。這不是依清單索引將 A、B 逐對相減；交換 A、B 通常會得到不同結果。

結果會重新產生 Triangle Mesh，不保留原頂點索引、UV 或儲存的頂點法線；需要面法線時可接 Face Normals。結果支援 Preview 與 Bake。

## 輸入限制

A、B 都至少需要一個 Mesh。所有輸入必須是封閉、定向一致、拓撲有效的 2-manifold Triangle Mesh；開放面、自交或退化網格可能回報錯誤。此節點不修補網格，也不會自動把 Surface／BRep 轉成 Mesh。

若主體完全被扣除，結果可能是空網格，不會另外產生替代幾何。

## 相關 Node

[Mesh Union](mesh-union.md)、[Mesh Intersection](mesh-intersection.md)、[Mesh BRep](mesh-brep.md)。
