---
title: "Sift Pattern"
description: "依循環圖樣將清單分派至多個輸出，保留原始項目位置。"
groupId: list
group: List
groupOrder: 80
category: "Get"
order: 330
inputs:
  - name: "List"
    type: "Value List"
    description: "有序資料清單。"
  - name: "Pattern"
    type: "Value List"
    description: "指定各項目對應輸出插槽的循環圖樣。"
outputs:
  - name: "Stream 0…"
    type: "Value List"
    description: "保留原始長度及位置的分派清單。"
---

## 使用方式

List=[A,B,C,D]、Pattern=[0,1] 時，Stream 0 為 [A,null,C,null]，Stream 1 為 [null,B,null,D]。可將這些輸出接至 Combine Data 還原資料。

## 輸入限制

Pattern 為非空的零起算插槽索引序列。
