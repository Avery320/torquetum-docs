---
title: "Hexagonal Grid"
description: "建立由正六邊形格框及各格中心構成的平面格網。"
groupId: vector
group: Vector
groupOrder: 50
category: "Grid"
order: 200
inputs:
  - name: "Plane"
    type: "Plane"
    description: "格網的起始位置與局部方向，省略時使用 World XY。"
  - name: "Size"
    type: "Number"
    description: "正六邊形中心至頂點的半徑，等於邊長。"
    defaultValue: "1"
  - name: "Extent X"
    type: "Number"
    description: "X 方向的格數。"
    defaultValue: "4"
  - name: "Extent Y"
    type: "Number"
    description: "Y 方向的格數。"
    defaultValue: "4"
outputs:
  - name: "Cells"
    type: "Curve Tree"
    description: "封閉六邊形格框的 Data Tree，依 X 方向分支。"
  - name: "Points"
    type: "Point Tree"
    description: "每個六邊形的中心點，與 Cells 分支和順序對應。"
---

## 使用方式

Extent X = 2、Extent Y = 3 可建立 6 個六邊形，以及 6 個格中心。把 Points 作為其他幾何的放置位置，或將 Cells 透過 Graft 接到 Boundary Surface，逐格建立曲面。

## 輸入限制

Size 大於 0，兩軸的格數皆為正整數。格網規模須滿足 (Extent X + 1) × (Extent Y + 1) 不大於 65,536。

## 相關 Node

[Triangular Grid](triangular-grid.md)、[Square Grid](square-grid.md)、[Boundary Surface](../surface/boundary-surface.md)。
