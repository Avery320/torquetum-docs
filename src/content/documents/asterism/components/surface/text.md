---
title: "Text On Surface"
description: "將 Simplex 描邊文字映射至曲面，可選擇建立圓形描邊實體。"
groupId: surface
group: Surface
groupOrder: 48
category: "Get"
order: 400
inputs:
  - name: "Surface"
    type: "Surface"
    description: "曲面。"
  - name: "UV"
    type: "UV or Point"
    description: "曲面 U、V 參數。"
  - name: "Text"
    type: "Text"
    description: "文字內容。"
    defaultValue: "Text"
  - name: "Stroke Font"
    type: "Text"
    description: "Stroke Font 的文字。"
    defaultValue: "Simplex"
  - name: "Character Height"
    type: "Number"
    description: "Character Height 的數值，使用 Project 長度單位。"
    defaultValue: "1"
  - name: "Stroke Depth"
    type: "Number"
    description: "Stroke Depth 的數值，使用 Project 長度單位，至少 0。"
    defaultValue: "0"
outputs:
  - name: "Strokes"
    type: "Curve List"
    description: "Strokes 的曲線清單。"
  - name: "Solids"
    type: "BRep List"
    description: "Solids 的BRep清單。"
---

## 使用方式

接入 Surface、UV 定位、Text 及 Character Height。文字描邊按曲面的局部方向映射至面上；Stroke Depth 大於 0 時另產生具有圓形截面的描邊實體。可使用 Strokes 或 Solids 接續幾何加工。

## 輸入限制

目前 Stroke Font 使用 Simplex，字高須為正數，Stroke Depth 非負，UV 定位需可在曲面求值。
