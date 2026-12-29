---
title: "Control Point Loft"
description: "使用相容截面的控制點排列成單一有理曲面。"
groupId: surface
group: Surface
groupOrder: 48
category: "Create"
order: 240
inputs:
  - name: "Profiles"
    type: "Curve List"
    description: "依序排列的截面。"
  - name: "V Degree"
    type: "Number"
    description: "V Degree 的數值，至少 1。"
    defaultValue: "1"
outputs:
  - name: "Surface"
    type: "Surface"
    description: "求值後的曲面。"
---

## 使用方式

將控制點結構相容的 Profiles 依序接入，V Degree 控制跨截面方向的曲面次數。適合希望直接由來源截面的控制網格形成 Loft 的情況。

## 輸入限制

截面控制點、次數及節點表示須相容，V Degree 需符合截面數量。
