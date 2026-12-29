---
title: "Right Trigonometry"
description: "依已知邊長及對應角求解 C 為 90 度的直角三角形。"
groupId: math
group: Math
groupOrder: 60
category: "Trig"
order: 600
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

Sides 按 a,b,c、Angles 按 A,B,C 排列，未知位置使用 null。直角模式自動使用 C=90°，輸出各有效邊長與角度組合。適合已知斜邊及一條直角邊或一個銳角的情況。

## 輸入限制

必須提供足夠且相容的獨立量測資料，包含至少一條正邊長。
