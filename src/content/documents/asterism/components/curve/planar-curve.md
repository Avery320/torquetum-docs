---
title: "Planar Curve"
description: "檢查 Curve 的幾何是否位在同一平面。"
groupId: curve
group: Curve
groupOrder: 46
category: "Get"
order: 430
inputs:
  - name: "Curve"
    type: "Curve"
    description: "要測試平面性的 Curve。"
outputs:
  - name: "Planar"
    type: "Boolean"
    description: "核心判定曲線共平面時為 true。"
  - name: "Plane"
    type: "Plane"
    description: "檢查曲線平面性所使用的平面。"
  - name: "Maximum Deviation"
    type: "Number"
    description: "曲線偏離參考平面的最大距離，使用 Project 長度單位。"
---

## 使用方式

可在建立 Boundary Surface、Region Boolean 或 Populate 2D 前檢查平面條件。搭配 Closed Curve 可分別檢查封閉及平面性。

Plane 回傳求得的參考平面，Maximum Deviation 提供曲線偏離該平面的最大距離。可依偏差量評估是否適用平面操作。

## 輸入限制

平面曲線仍可能開放或自交，建立面時需額外確認輪廓有效。

## 相關 Node

[Closed Curve](closed-curve.md)、[Boundary Surface](../surface/boundary-surface.md)、[Plane Fit](../plane/plane-fit.md)。
