---
title: "Project Curve"
description: "沿指定 Vector 將 Curve 投影到 Surface 或 BRep 的面域上。"
groupId: curve
group: Curve
groupOrder: 46
category: "Operations"
order: 820
inputs:
  - name: "Curve"
    type: "Curve"
    description: "要投影的 Curve。"
  - name: "Surface or BRep"
    type: "Surface or BRep"
    description: "投影的目標 Surface 或 BRep。"
  - name: "Direction"
    type: "Vector"
    description: "投影方向，預設沿世界負 Z 軸。"
    defaultValue: "[0, 0, -1]"
outputs:
  - name: "Curves"
    type: "Curve List"
    description: "投影至目標的 Curve 清單，依目標面的覆蓋範圍截取。"
---

## 使用方式

當曲線位於曲面上方時，可使用方向 [0, 0, -1] 將路徑投影至下方目標。非平面的 BRep 亦可作為目標，輸出可能分為多段。

## 輸入限制

Direction 需非零。曲線與目標沿指定方向無有效投影時，可能得到空清單。

## 相關 Node

[Pull Curve](pull-curve.md)、[Curve | Surface, BRep or Mesh](../intersect/curve-surface-or-brep.md)、[Split Surface](../surface/split-surface.md)。
