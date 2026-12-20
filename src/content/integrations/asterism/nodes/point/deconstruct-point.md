---
title: "Deconstruct Point"
description: "將 Point 拆解為 X、Y、Z 三個座標數值。"
groupId: point
group: Point
groupOrder: 40
category: "Extract"
order: 10
inputs:
  - name: "Point"
    type: "Point"
    description: "要拆解的點；未連線時使用原點。"
    defaultValue: "(0, 0, 0)"
outputs:
  - name: "X"
    type: "Number"
    description: "X 座標，以專案長度單位輸出。"
  - name: "Y"
    type: "Number"
    description: "Y 座標，以專案長度單位輸出。"
  - name: "Z"
    type: "Number"
    description: "Z 座標，以專案長度單位輸出。"
---

## 使用方式

將 Point 接入後，分別取出三個座標。多筆 Point 會逐項拆解，保持對應順序。

此節點讀取 Point 現有的座標，不提供另一個 Plane 作為參考座標系，也不會自動拆解 Vector。輸出數值可再接回 Point XYZ。

## 相關 Node

[Point XYZ](point-xyz.md)、[Point 參數](../parameter/point.md)、[Panel](../parameter/panel.md)。
