---
title: "Length Domain"
description: "量測 Curve 在指定正規化 Domain 兩端之間的實際弧長。"
groupId: curve
group: Curve
groupOrder: 46
category: "Get"
order: 220
inputs:
  - name: "Curve"
    type: "Curve"
    description: "被量測的 Curve。"
  - name: "Domain"
    type: "Interval"
    description: "曲線的 [0, 1] 參數區間，例如 [0.25, 0.75]。"
    defaultValue: "[0, 1]"
outputs:
  - name: "Length"
    type: "Number"
    description: "兩參數之間沿曲線量測的非負弧長，使用 Project 長度單位。"
---

## 使用方式

將 Construct Domain 的輸出接入 Domain。區間 [0, 1] 得到完整曲線長度。非均勻參數化曲線的 [0, 0.5] 不一定等於曲線總長度的一半。區間兩端以數值排序後進行量測。

## 輸入限制

區間兩端需在 [0, 1] 內。

## 相關 Node

[Length](curve-length.md)、[Length Parameter](length-parameter.md)、[Sub Curve](sub-curve.md)。
