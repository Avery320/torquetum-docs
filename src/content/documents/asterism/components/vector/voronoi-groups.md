---
title: "Voronoi Groups"
description: "在第一代 Voronoi 分區內裁切第二代種子所形成的子分區。"
groupId: vector
group: Vector
groupOrder: 50
category: "Grid"
order: 450
inputs:
  - name: "Seeds"
    type: "Point List"
    description: "Seeds 的點清單。"
  - name: "Second Generation"
    type: "Point List"
    description: "Second Generation 的點清單。"
  - name: "Region"
    type: "Curve, Surface or single-face BRep"
    description: "界定有效範圍的區域。"
  - name: "Plane"
    type: "Plane"
    description: "運算所使用的參考平面。"
outputs:
  - name: "First Generation"
    type: "Surface Tree"
    description: "First Generation 的曲面，保留 Data Tree 分支。"
  - name: "Second Generation"
    type: "Surface Tree"
    description: "Second Generation 的曲面，保留 Data Tree 分支。"
  - name: "Second Generation Seed Indices"
    type: "Number Tree"
    description: "Second Generation Seed Indices 的數值，保留 Data Tree 分支。"
---

## 使用方式

Seeds 建立第一代平面分區，Second Generation 提供第二代種子。可指定 Region 及投影 Plane。First Generation、Second Generation 及 Second Generation Seed Indices 保留對應的分組關係，方便依母分區取得其子區域。
