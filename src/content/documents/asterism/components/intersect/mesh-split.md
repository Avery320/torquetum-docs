---
title: "Mesh Split"
description: "以一或多個 Mesh 切割目標網格，支援開放網格及封閉實體。"
groupId: intersect
group: Intersect
groupOrder: 52
category: "Shape"
order: 210
inputs:
  - name: "Mesh"
    type: "Mesh"
    description: "有效、封閉且定向一致的 Triangle Mesh 實體。"
  - name: "Cutters"
    type: "Mesh List"
    description: "一個或多個用於分割的 Mesh。"
outputs:
  - name: "Meshes"
    type: "Mesh List"
    description: "網格分割結果；每項可包含多個不相連部分。"
---

## 使用方式

將目標 Mesh 與 Cutters 清單接入。若來源及刀具均為有效封閉定向網格，進行實體網格分割；若含開放網格，依網格面求交分割。輸出各結果 Mesh。

## 輸入限制

幾何須能建立有效切割交界，退化面或無效拓撲可能導致失敗。無刀具時沿用來源 Mesh。

## 相關 Node

[Split Mesh By Plane](split-mesh-by-plane.md)、[Mesh Difference](../mesh/mesh-difference.md)、[Mesh Intersection](../mesh/mesh-intersection.md)。
