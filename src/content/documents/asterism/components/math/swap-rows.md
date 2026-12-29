---
title: "Swap Rows"
description: "依零起算索引交換矩陣的兩列。"
groupId: math
group: Math
groupOrder: 60
category: "Matrix"
order: 670
inputs:
  - name: "Matrix"
    type: "Matrix"
    description: "矩陣資料。"
  - name: "First"
    type: "Number"
    description: "第一項。"
    defaultValue: "0"
  - name: "Second"
    type: "Number"
    description: "秒數。"
    defaultValue: "1"
outputs:
  - name: "Matrix"
    type: "Matrix"
    description: "矩陣資料。"
---

## 使用方式

First 與 Second 指定兩個列索引，兩列的所有欄資料一併交換。

## 輸入限制

列索引須位於有效矩陣範圍。
