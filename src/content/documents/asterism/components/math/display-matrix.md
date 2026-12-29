---
title: "Display Matrix"
description: "將矩陣的各列對齊格式化為可在畫布檢視的文字。"
groupId: math
group: Math
groupOrder: 60
category: "Matrix"
order: 640
inputs:
  - name: "Matrix"
    type: "Matrix"
    description: "矩陣資料。"
    defaultValue: ""
outputs:
  - name: "Rows"
    type: "Value List"
    description: "列資料清單。"
---

## 使用方式

將 Matrix 接入元件，Rows 輸出每列的對齊文字。適用於查看矩陣的數值及排列，數學運算仍使用原矩陣資料。
