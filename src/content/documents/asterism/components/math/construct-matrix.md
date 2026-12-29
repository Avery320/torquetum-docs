---
title: "Construct Matrix"
description: "依列數、欄數與列順序的數值建立通用矩陣。"
groupId: math
group: Math
groupOrder: 60
category: "Matrix"
order: 620
inputs:
  - name: "Rows"
    type: "Number"
    description: "列資料。"
    defaultValue: "2"
  - name: "Columns"
    type: "Number"
    description: "欄資料。"
    defaultValue: "2"
  - name: "Values"
    type: "Value List"
    description: "資料項目。"
outputs:
  - name: "Matrix"
    type: "Matrix"
    description: "矩陣資料。"
---

## 使用方式

例如 Rows=2、Columns=3、Values=[1,2,3,4,5,6] 建立第一列 [1,2,3]、第二列 [4,5,6] 的矩陣。可接 Transpose Matrix 或其他矩陣操作。

## 輸入限制

Rows 與 Columns 為正整數，數值個數須等於兩者乘積。
