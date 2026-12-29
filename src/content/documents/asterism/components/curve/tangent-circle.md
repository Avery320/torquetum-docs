---
title: "Tangent Circle"
description: "依兩條或三條曲線的切觸條件建立圓。"
groupId: curve
group: Curve
groupOrder: 46
category: "Create"
order: 260
inputs:
  - name: "Curve A"
    type: "Curve"
    description: "Curve A 的曲線。"
  - name: "Curve B"
    type: "Curve"
    description: "Curve B 的曲線。"
  - name: "Curve C"
    type: "Curve"
    description: "選填的第三條切觸曲線。"
  - name: "Centre Guide"
    type: "Point"
    description: "用來定位圓心或消除多解歧義的參考點。"
  - name: "Radius"
    type: "Number"
    description: "半徑，使用 Project 長度單位。"
outputs:
  - name: "Circle"
    type: "Curve"
    description: "Circle 的曲線。"
  - name: "Radius"
    type: "Number"
    description: "半徑，使用 Project 長度單位。"
  - name: "Contacts"
    type: "Point List"
    description: "圓與輸入曲線相切的位置清單。"
---

## 使用方式

先接 Curve A、B，依問題可接第三條曲線、指定 Radius 或提供 Centre Guide。Guide 用於選擇接近目標位置的解，輸出相切圓、半徑與各切點。

## 輸入限制

候選曲線須能形成有效切觸解。多組解同樣符合條件時需調整 Guide 或半徑。
