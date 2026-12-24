---
title: "Rectangular Grid"
description: "在平面上建立 X、Y 方向尺寸可分別指定的矩形格網。"
groupId: vector
group: Vector
groupOrder: 50
category: "Grid"
order: 180
inputs:
  - name: "Plane"
    type: "Plane"
    description: "格網起始平面，從原點沿局部 X、Y 正方向展開。"
    defaultValue: "World XY"
  - name: "Size X"
    type: "Number"
    description: "每格沿 X 的長度。"
    defaultValue: "1"
  - name: "Size Y"
    type: "Number"
    description: "每格沿 Y 的長度。"
    defaultValue: "1"
  - name: "Extent X"
    type: "Number"
    description: "局部 X 方向的格數。"
    defaultValue: "4"
  - name: "Extent Y"
    type: "Number"
    description: "局部 Y 方向的格數。"
    defaultValue: "4"
outputs:
  - name: "Cells"
    type: "Curve Tree"
    description: "各封閉矩形格框的 Data Tree，按 X 方向分支。"
  - name: "Points"
    type: "Point Tree"
    description: "格線交點的 Data Tree，按 X 方向分支，每個共享角點只出現一次。"
---

## 使用方式

例如 Size X = 2、Size Y = 1，Extent X = 3、Extent Y = 2 時會得到 6 個 2 × 1 的矩形和 12 個角點。將 Cells 接入 Graft 再接到 Boundary Surface，即可逐格建立平面區域。

## 輸入限制

尺寸須為正值，格數為正整數。每張格網的角點數量 (Extent X + 1) × (Extent Y + 1) 不可超過 65,536。

## 相關 Node

[Square Grid](square-grid.md)、[Populate 2D](populate-2d.md)、[Boundary Surface](../surface/boundary-surface.md)。
