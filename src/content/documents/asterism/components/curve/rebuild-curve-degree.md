---
title: "Rebuild Curve Degree"
description: "以指定階數及容差重建 Curve 的原生 B-spline 表示。"
groupId: curve
group: Curve
groupOrder: 46
category: "Operations"
order: 470
inputs:
  - name: "Curve"
    type: "Curve"
    description: "需要重建的 Curve。"
  - name: "Degree"
    type: "Number"
    description: "目標正整數階數。"
    defaultValue: "3"
  - name: "Tolerance"
    type: "Number"
    description: "幾何重建的允許偏差，使用 Project 長度單位。"
    defaultValue: "1e-07"
outputs:
  - name: "Curve"
    type: "Curve"
    description: "完成重建的 Curve。"
---

## 使用方式

用於在後續曲面建立或編輯之前調整曲線階數。先檢查原曲線的形狀與曲率，再選擇 Degree 與足夠小的 Tolerance，可搭配 Curvature 比較結果。

## 輸入限制

Degree 必須為正整數，Tolerance 必須大於 0。曲線結構或指定容差可能使核心無法完成階數重建。

## 相關 Node

[NURBS Curve](nurbs-curve.md)、[Spline Data](spline-data.md)、[Curvature](curvature.md)。
