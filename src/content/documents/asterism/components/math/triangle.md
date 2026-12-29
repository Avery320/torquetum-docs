---
title: "Triangle Trigonometry"
description: "由已知邊長與相對角求出所有有效三角形解。"
groupId: math
group: Math
groupOrder: 60
category: "Trig"
order: 610
inputs:
  - name: "Sides a,b,c"
    type: "Value List"
    description: "Sides a,b,c 的資料清單。"
  - name: "Angles A,B,C"
    type: "Value List"
    description: "Angles A,B,C 的資料清單。"
outputs:
  - name: "Side triples"
    type: "Value List"
    description: "Side triples 的資料清單。"
  - name: "Angle triples"
    type: "Value List"
    description: "Angle triples 的資料清單。"
  - name: "Solutions"
    type: "Number"
    description: "Solutions 的數值。"
---

## 使用方式

Sides 使用 a,b,c、Angles 使用相對角 A,B,C，未知項目用 null 保留位置。可提供三邊、兩邊及一角或一邊與兩角等條件；有兩個有效解時輸出兩組 Side triples 和 Angle triples。

## 輸入限制

至少三個相容獨立量測，包含一邊；角使用度且介於 0 與 180 之間。
