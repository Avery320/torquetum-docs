---
title: "Fit Loft"
description: "對各截面取樣後擬合指定 U/V 次數的曲面。"
groupId: surface
group: Surface
groupOrder: 48
category: "Create"
order: 250
inputs:
  - name: "Profiles"
    type: "Curve List"
    description: "依序排列的截面。"
  - name: "U Count"
    type: "Number"
    description: "U 方向數量，至少 2。"
    defaultValue: "12"
  - name: "U Degree"
    type: "Number"
    description: "U Degree 的數值，至少 1。"
    defaultValue: "3"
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

將 Profiles 接入，U Count 決定每條截面的取樣數量，U Degree 與 V Degree 分別設定截面方向及跨截面方向的曲面次數。適合截面結構不同但希望使用統一曲面表示的情況。

## 輸入限制

U Count、U/V Degree 及截面數須能形成有效曲面。
