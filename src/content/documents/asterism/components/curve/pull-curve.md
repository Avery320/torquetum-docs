---
title: "Pull Curve"
description: "沿 Surface 或 BRep 各目標面的法線進行曲線投影。"
groupId: curve
group: Curve
groupOrder: 46
category: "Operations"
order: 500
inputs:
  - name: "Curve"
    type: "Curve"
    description: "要貼合至目標的 Curve。"
  - name: "Surface or BRep"
    type: "Surface or BRep"
    description: "接受法向投影的 Surface 或 BRep。"
  - name: "Max Distance"
    type: "Number"
    description: "最大法向投影距離，0 使用核心預設不另限制距離。"
    defaultValue: "0"
  - name: "Tolerance"
    type: "Number"
    description: "法向投影的幾何容差，使用 Project 長度單位。"
    defaultValue: "1e-07"
outputs:
  - name: "Curves"
    type: "Curve List"
    description: "落在目標有界面上的原生投影 Curve 清單。"
---

## 使用方式

用於將平面曲線貼合到曲面。Pull Curve 依目標表面法向求投影，因此可在曲面上形成與固定方向 Project Curve 不同的結果。Max Distance 可限制允許的投影距離。

## 輸入限制

Max Distance 非負且 Tolerance 大於 0。投影可能分成多段，或因曲面範圍及幾何條件而無法形成結果。

## 相關 Node

[Project Curve](project-curve.md)、[Surface Closest Point](../surface/surface-closest-point.md)、[Trim Surface](../surface/trim-surface.md)。
