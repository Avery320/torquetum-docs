---
title: "Fit Curve"
description: "在給定距離容差內擬合完整曲線的 B-spline。"
groupId: curve
group: Curve
groupOrder: 46
category: "Operations"
order: 740
inputs:
  - name: "Curve"
    type: "Curve"
    description: "曲線。"
  - name: "Degree"
    type: "Number"
    description: "曲線或曲面的次數，至少 1。"
  - name: "Tolerance"
    type: "Number"
    description: "幾何容差，使用 Project 長度單位，至少 0。"
    defaultValue: "1e-07"
outputs:
  - name: "Curve"
    type: "Curve"
    description: "求值後的曲線。"
---

## 使用方式

接入 Curve，指定目標 Degree 與 Tolerance 進行曲線擬合。可搭配原曲線及 Curve Proximity 檢視擬合結果，或將新曲線接到曲面建構元件。

## 輸入限制

次數及容差需能產生有效擬合。
