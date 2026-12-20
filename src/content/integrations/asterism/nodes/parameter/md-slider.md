---
title: MD Slider
description: 在方形控制區同時調整 X 與 Y，並輸出 XY 平面上的點。
groupId: parameter
group: Parameter
groupOrder: 30
category: Create
order: 15
outputs:
  - name: Point
    type: Point
    description: 輸出 Point(X, Y, 0)。
controls:
  - name: Position
    type: XY Pad
    description: 拖曳控制點調整兩軸，或直接在下方輸入 X 與 Y。
    defaultValue: "(0.5, 0.5)"
    options: "X 與 Y 都限制在 0 至 1。"
---

輸出可以接到接受 Point 的節點。若後續需要分別使用 X 或 Y，接上 [Deconstruct Point](../point/deconstruct-point.md) 取出座標。
