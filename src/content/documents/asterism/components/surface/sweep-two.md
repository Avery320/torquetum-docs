---
title: "Sweep2"
description: "使用兩條導引線及橫向截面建立雙軌 Sweep 曲面。"
groupId: surface
group: Surface
groupOrder: 48
category: "Create"
order: 180
inputs:
  - name: "Rail A"
    type: "Curve"
    description: "Rail A 的曲線。"
  - name: "Rail B"
    type: "Curve"
    description: "Rail B 的曲線。"
  - name: "Sections"
    type: "Curve List"
    description: "Sections 的曲線清單。"
  - name: "Maintain Height"
    type: "Boolean"
    description: "Maintain Height 的布林值。"
    defaultValue: "false"
outputs:
  - name: "Surface"
    type: "Surface"
    description: "求值後的曲面。"
---

## 使用方式

接入 Rail A、Rail B 及按軌道次序排列的 Sections，截面應跨越兩條軌道。Maintain Height 可限制掃掠時截面高度的變化。

## 輸入限制

兩條軌道須開放且相容，截面與軌道的對應次序須有效。
