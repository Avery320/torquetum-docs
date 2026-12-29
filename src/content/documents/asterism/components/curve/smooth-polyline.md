---
title: "Smooth Polyline"
description: "進行鄰近頂點平滑，保留開放折線的首尾。"
groupId: curve
group: Curve
groupOrder: 46
category: "Operations"
order: 810
inputs:
  - name: "Curve"
    type: "Curve"
    description: "曲線。"
  - name: "Strength"
    type: "Number"
    description: "作用強度，範圍 0 至 1。"
    defaultValue: "0.5"
  - name: "Iterations"
    type: "Number"
    description: "Iterations 的數值，至少 0。"
    defaultValue: "1"
outputs:
  - name: "Curve"
    type: "Curve"
    description: "求值後的曲線。"
---

## 使用方式

Strength 控制每次向鄰近頂點平均位置移動的比例，Iterations 決定平滑次數。適合調整折線形狀，封閉曲線按環狀鄰點處理。

## 輸入限制

Strength 介於 0 與 1，Iterations 為非負整數。
