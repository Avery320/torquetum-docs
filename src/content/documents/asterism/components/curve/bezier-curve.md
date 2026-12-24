---
title: "Bézier Curve"
description: "依控制點建立一條 Bézier Curve，亦支援逐點權重的有理曲線。"
groupId: curve
group: Curve
groupOrder: 46
category: "Create"
order: 110
inputs:
  - name: "Points"
    type: "Point List"
    description: "依曲線方向排列的控制點，至少 2 點、最多 26 點。"
  - name: "Weights"
    type: "Number List"
    description: "各控制點的正權重。空清單採用等權重。"
    defaultValue: "[]"
outputs:
  - name: "Curve"
    type: "Curve"
    description: "階數為控制點數減 1 的 Curve。"
---

## 使用方式

以三個控制點建立二次 Bézier，以四點建立三次 Bézier。移動內部控制點調整曲線形狀，或給予不同的 Weights 改變拉近控制點的程度。曲線通過兩端控制點。

## 輸入限制

Weights 有提供時，數量須與 Points 完全相同且每個值大於 0。

## 相關 Node

[NURBS Curve](nurbs-curve.md)、[Spline Data](spline-data.md)、[Curve Control Points](curve-control-points.md)。
