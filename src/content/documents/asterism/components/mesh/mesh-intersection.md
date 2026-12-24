---
title: "Mesh Intersection"
description: "先分別聯集 Meshes A 與 Meshes B，再取得兩個集合共同佔據的實體範圍。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Boolean"
order: 110
inputs:
  - name: "Meshes A"
    type: "Mesh List"
    description: "第一組非空網格集合。"
  - name: "Meshes B"
    type: "Mesh List"
    description: "第二組非空網格集合。"
outputs:
  - name: "Result"
    type: "Mesh"
    description: "A 聯集與 B 聯集的實體交集。"
---

## 使用方式

每個分支計算 `Union(A) ∩ Union(B)`。同組內先做聯集，不是把所有輸入 Mesh 逐一取共同交集，也不是依索引逐對配對。

結果會重新產生 Triangle Mesh，不保留原頂點索引、UV 或儲存的頂點法線；需要面法線時可接 Face Normals。結果支援 Preview 與 Bake。

## 輸入限制

A、B 都至少需要一個 Mesh。所有輸入必須是封閉、定向一致、拓撲有效的 2-manifold Triangle Mesh；開放面、自交或退化網格可能回報錯誤。此節點不修補網格，也不會自動把 Surface／BRep 轉成 Mesh。

沒有共同實體範圍時，結果可能是空網格。這是實體交集，不是 Mesh 相交曲線或切片。

## 相關 Node

[Mesh Union](mesh-union.md)、[Mesh Difference](mesh-difference.md)、[Mesh BRep](mesh-brep.md)。
