---
title: "Facet Dome"
description: "依球面取樣位置建立切平面分片，並投影其圖樣至 Box 底面。"
groupId: vector
group: Vector
groupOrder: 50
category: "Grid"
order: 350
inputs:
  - name: "Points"
    type: "Point List"
    description: "依輸入次序排列的點。"
  - name: "Bounding Box"
    type: "BRep"
    description: "Bounding Box 的BRep。"
outputs:
  - name: "Projected Pattern"
    type: "Curve Tree"
    description: "Projected Pattern 的曲線，保留 Data Tree 分支。"
  - name: "Dome Facets"
    type: "Surface Tree"
    description: "Dome Facets 的曲面，保留 Data Tree 分支。"
---

## 使用方式

將球面分布的 Points 與 Bounding Box 接入，取得對應球面位置的平面分片 Dome Facets 及 Projected Pattern。輸出分支可用於分片組裝、投影或後續平面圖樣建構。

## 輸入限制

點集合須能建立有效球面擬合，Bounding Box 須有效。
