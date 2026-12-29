---
title: "Swap Columns"
description: "依零起算索引交換矩陣的兩欄。"
groupId: math
group: Math
groupOrder: 60
category: "Matrix"
order: 660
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

接入 Matrix，First 與 Second 指定兩個欄索引。各列中的對應欄位置相互交換，其他資料維持原排列。

## 輸入限制

欄索引須位於有效矩陣範圍。
