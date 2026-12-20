---
title: "Rectangular Grid"
description: "在平面上以兩個獨立的邊長建立矩形格網。"
groupId: vector
group: Vector
groupOrder: 50
category: "Grid"
order: 20
inputs:
  - name: "Plane"
    type: "Plane"
    description: "格網從平面原點沿局部 X、Y 正方向展開。"
    defaultValue: "World XY"
  - name: "Size X"
    type: "Number"
    description: "每格沿局部 X 軸的正長度。"
    defaultValue: "1 m"
  - name: "Size Y"
    type: "Number"
    description: "每格沿局部 Y 軸的正長度。"
    defaultValue: "1 m"
  - name: "Extent X"
    type: "Number"
    description: "局部 X 方向的格數，必須為正整數。"
    defaultValue: "4"
  - name: "Extent Y"
    type: "Number"
    description: "局部 Y 方向的格數，必須為正整數。"
    defaultValue: "4"
outputs:
  - name: "Cells"
    type: "Curve Tree"
    description: "封閉的矩形格框，每一欄為一個分支。格框可接 Populate 2D。"
  - name: "Points"
    type: "Point Tree"
    description: "格線交點，每一欄為一個分支。同一格網的共享角點只輸出一次。"
---

## 使用方式

Extent X 設為 2、Extent Y 設為 3 時，會輸出 6 個格框和 12 個角點。每張格網最多輸出 65,536 個角點。角點可直接接入 Point 或後續排布操作。

可將 Cells 接到 [Populate 2D](populate-2d.md)，在各格內產生分散的點。
