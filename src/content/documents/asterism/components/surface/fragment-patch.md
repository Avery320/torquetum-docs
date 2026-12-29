---
title: "Fragment Patch"
description: "將封閉折線內部三角化並縫合原生平面片成 BRep。"
groupId: surface
group: Surface
groupOrder: 48
category: "Create"
order: 130
inputs:
  - name: "Boundary"
    type: "Curve"
    description: "區域邊界。"
outputs:
  - name: "BRep"
    type: "BRep"
    description: "原生 BRep 形體。"
---

## 使用方式

接入 Boundary，元件將其頂點投影至參考平面，依輪廓建立三角形拓撲，再沿原空間頂點縫合各三角片。適用於分片的自由曲面近似。

## 輸入限制

Boundary 須為有效封閉線形輪廓，投影後不能自交且必須可三角化。
