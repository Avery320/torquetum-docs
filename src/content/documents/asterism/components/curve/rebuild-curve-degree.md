---
title: "Rebuild Curve Degree"
description: "依目標次數或控制點數重建精確的 B-spline 曲線。"
groupId: curve
group: Curve
groupOrder: 46
category: "Operations"
order: 730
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
  - name: "Control Point Count"
    type: "Number"
    description: "選填的重建控制點數。"
  - name: "Keep End Tangents"
    type: "Boolean"
    description: "是否保留端點切線，需指定控制點數。"
    defaultValue: "false"
outputs:
  - name: "Curve"
    type: "Curve"
    description: "完成重建的 Curve。"
---

## 使用方式

指定 Degree 及 Tolerance 即可重建曲線次數。可額外接入 Control Point Count，按弧長取樣後建立指定控制點數的曲線。Keep End Tangents 搭配控制點數保留端點切線約束。

## 輸入限制

Degree 須為正整數。指定 Control Point Count 時須大於 Degree 且容納端點約束；Keep End Tangents 需同時指定控制點數。

## 相關 Node

[NURBS Curve](nurbs-curve.md)、[Spline Data](spline-data.md)、[Curvature](curvature.md)。
