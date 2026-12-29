---
title: "Rail Revolution"
description: "使旋轉曲面的半徑與高度沿指定導線變化。"
groupId: surface
group: Surface
groupOrder: 48
category: "Create"
order: 220
inputs:
  - name: "Profile"
    type: "Curve"
    description: "Profile 的曲線。"
  - name: "Rail"
    type: "Curve"
    description: "導引曲線。"
  - name: "Axis Origin"
    type: "Point"
    description: "Axis Origin 的點。"
  - name: "Axis Direction"
    type: "Vector"
    description: "Axis Direction 的向量。"
    defaultValue: "[0, 0, 1]"
  - name: "Scale Height"
    type: "Boolean"
    description: "Scale Height 的布林值。"
    defaultValue: "false"
outputs:
  - name: "Surface"
    type: "Surface"
    description: "求值後的曲面。"
---

## 使用方式

接入 Profile、Rail、Axis Origin 及 Axis Direction。元件依導線相對旋轉軸的幾何變化建立曲面，Scale Height 開啟時也依導線調整截面高度。

## 輸入限制

軸方向不可為零，截面與導線須滿足旋轉構造條件。
