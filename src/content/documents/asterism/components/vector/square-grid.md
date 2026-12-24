---
title: "Square Grid"
description: "在平面上建立規則的正方形格網及共享角點。"
groupId: vector
group: Vector
groupOrder: 50
category: "Grid"
order: 170
inputs:
  - name: "Plane"
    type: "Plane"
    description: "格網起始平面，從原點沿局部 X、Y 正方向展開。"
    defaultValue: "World XY"
  - name: "Size"
    type: "Number"
    description: "每格的正方形邊長。"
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
    description: "封閉正方形格框，按 X 方向分支，每個分支包含沿 Y 方向的格框。"
  - name: "Points"
    type: "Point Tree"
    description: "格線交點，按 X 方向分支，共享角點只輸出一次。"
---

## 使用方式

Extent X = 2、Extent Y = 3 時輸出 6 個格框與 12 個角點。Cells 可直接接入 Populate 2D。若要逐格建面，先將 Cells 接入 Graft，再接到 Boundary Surface。Points 可用於後續幾何排布。

## 輸入限制

Size 須大於 0，Extent X、Extent Y 須為正整數。每張格網的角點數量 (Extent X + 1) × (Extent Y + 1) 不可超過 65,536。

## 相關 Node

[Rectangular Grid](rectangular-grid.md)、[Triangular Grid](triangular-grid.md)、[Populate 2D](populate-2d.md)。
