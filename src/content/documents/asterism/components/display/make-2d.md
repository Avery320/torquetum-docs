---
title: "Make2D"
description: "將多個幾何共同投影至二維圖面，並標示曲線可見性及邊類型。"
groupId: display
group: Display
groupOrder: 70
category: "Drawing"
order: 410
inputs:
  - name: "Geometry"
    type: "Geometry List"
    description: "參與運算的幾何清單。"
  - name: "View"
    type: "View"
    description: "由 Make2D 視圖節點提供的投影定義。"
  - name: "Clip planes"
    type: "Plane List"
    description: "額外限制投影範圍的裁切平面。"
outputs:
  - name: "Curves"
    type: "Curve List"
    description: "位於圖面 XY 的二維投影曲線。"
  - name: "Source indices"
    type: "Number List"
    description: "各曲線所屬來源幾何的零起始索引。"
  - name: "Visible"
    type: "Boolean List"
    description: "各曲線對應的可見性。"
  - name: "Edge types"
    type: "Text List"
    description: "各曲線的邊分類，可供圖面樣式篩選。"
---

## 使用方式

將 Geometry 清單及 View 接入，會依同一視圖處理幾何的投影與遮擋。Curves 位於圖面的 XY 平面，Source indices 對應來源清單索引，Visible 與 Edge types 可供分類顯示。

## 輸入限制

視圖與額外 Clip planes 皆保留各裁切平面的負半空間。未指定 View 時使用 World XY 平行投影。
