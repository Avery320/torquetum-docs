---
title: "Create Set"
description: "依資料值建立不重複集合並提供來源到集合的索引映射。"
groupId: list
group: List
groupOrder: 80
category: "Sets"
order: 620
inputs:
  - name: "List"
    type: "Value List"
    description: "有序資料清單。"
outputs:
  - name: "List"
    type: "Value List"
    description: "依首次出現順序排列的不重複成員。"
  - name: "Indices"
    type: "Value List"
    description: "來源每項對應的集合索引。"
---

## 使用方式

輸入 [A,B,A,C]，輸出 List=[A,B,C]、Indices=[0,1,0,2]。集合保留各成員首次出現的順序。
