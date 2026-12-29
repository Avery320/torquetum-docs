---
title: "Stack Data"
description: "依各項不同的重複次數建立清單。"
groupId: list
group: List
groupOrder: 80
category: "Sequence"
order: 600
inputs:
  - name: "List"
    type: "Value List"
    description: "有序資料清單。"
  - name: "Counts"
    type: "Value List"
    description: "與來源清單一一對應的重複次數。"
outputs:
  - name: "List"
    type: "Value List"
    description: "有序資料清單。"
---

## 使用方式

例如 List=[A,B,C]、Counts=[2,0,3]，得到 [A,A,C,C,C]，每項的重複數由其對應位置決定。

## 輸入限制

Counts 與 List 的項目數必須相同，每個次數為非負整數。
