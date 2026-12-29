---
title: "Reduce Polyline"
description: "依形狀距離容差移除非必要的折線頂點。"
groupId: curve
group: Curve
groupOrder: 46
category: "Operations"
order: 800
inputs:
  - name: "Curve"
    type: "Curve"
    description: "曲線。"
  - name: "Tolerance"
    type: "Number"
    description: "幾何容差，使用 Project 長度單位，至少 0。"
    defaultValue: "1e-07"
outputs:
  - name: "Curve"
    type: "Curve"
    description: "求值後的曲線。"
  - name: "Vertices Removed"
    type: "Number"
    description: "Vertices Removed 的數值。"
---

## 使用方式

將折線或由直線段組成的 Curve 接入，增加 Tolerance 可容許更大的形狀偏差並減少更多控制頂點。輸出簡化後折線及移除頂點數。

## 輸入限制

來源須為線形曲線，容差非負。
