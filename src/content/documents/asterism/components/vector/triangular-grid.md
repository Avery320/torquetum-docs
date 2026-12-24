---
title: "Triangular Grid"
description: "建立由等邊三角形組成的平面格網。"
groupId: vector
group: Vector
groupOrder: 50
category: "Grid"
order: 190
inputs:
  - name: "Plane"
    type: "Plane"
    description: "格網的起始位置與局部方向，省略時使用 World XY。"
  - name: "Size"
    type: "Number"
    description: "三角形邊長。"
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
    description: "封閉的等邊三角形格框，按 X 方向分支，每格包含兩個三角形。"
  - name: "Points"
    type: "Point Tree"
    description: "各格的共享頂點，按 X 方向分支。"
---

## 使用方式

以 Size 設定等邊三角形邊長，沿 Y 每列會產生半格的 X 方向偏移。Extent X = 2、Extent Y = 3 時會建立 12 個三角形與 12 個共享頂點。將 Cells 接入 Graft 再接到 Boundary Surface，即可逐格建面。

## 輸入限制

Size 大於 0，Extent X、Extent Y 為正整數。角點數量 (Extent X + 1) × (Extent Y + 1) 不可超過 65,536。

## 相關 Node

[Square Grid](square-grid.md)、[Hexagonal Grid](hexagonal-grid.md)、[Boundary Surface](../surface/boundary-surface.md)。
