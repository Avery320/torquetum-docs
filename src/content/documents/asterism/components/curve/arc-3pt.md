---
title: "Arc 3Pt"
description: "建立從 Start 經過指定中間點到 End 的圓弧。"
groupId: curve
group: Curve
groupOrder: 46
category: "Create"
order: 160
inputs:
  - name: "Start"
    type: "Point"
    description: "圓弧起點。"
  - name: "Point on Arc"
    type: "Point"
    description: "圓弧必須經過的中間點，決定弧長與方向。"
  - name: "End"
    type: "Point"
    description: "圓弧終點。"
outputs:
  - name: "Curve"
    type: "Curve"
    description: "由三點建立的圓弧。"
---

## 使用方式

將三個 Point 分別接入 Start、Point on Arc 與 End。例如 `(-1, 0, 0)`、`(0, 1, 0)` 和 `(1, 0, 0)` 形成 XY 平面上的上半圓，可 Preview、Bake 或接入曲線操作。

## 輸入限制

三點必須為不同且不共線的有限座標，才能確定圓弧。

## 相關 Node

[Point XYZ](../point/point-xyz.md)、[Circle](circle.md)、[Divide Curve](divide-curve.md)。
