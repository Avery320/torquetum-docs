---
title: "Voronoi Cell"
description: "計算一個指定種子相對於鄰近種子的三維 Voronoi Cell。"
groupId: vector
group: Vector
groupOrder: 50
category: "Grid"
order: 440
inputs:
  - name: "Cell Seed"
    type: "Point"
    description: "Cell Seed 的點。"
  - name: "Neighbor Seeds"
    type: "Point List"
    description: "Neighbor Seeds 的點清單。"
  - name: "Bounding Solid"
    type: "BRep"
    description: "界定運算範圍的封閉實體。"
outputs:
  - name: "Cell Pieces"
    type: "BRep List"
    description: "Cell Pieces 的BRep清單。"
  - name: "Touches Boundary"
    type: "Boolean"
    description: "Touches Boundary 的布林值。"
---

## 使用方式

連接 Cell Seed 和 Neighbor Seeds，可另指定 Bounding Solid。輸出該種子的原生 Cell Pieces 及是否接觸裁切邊界，適合只分析特定種子的影響範圍。

## 輸入限制

裁切實體若有提供須為有效封閉 BRep。
