---
title: "Replace Nulls"
description: "替換清單中的缺值及非有限數值，並回傳替換次數。"
groupId: list
group: List
groupOrder: 80
category: "Edit"
order: 430
inputs:
  - name: "List"
    type: "Value List"
    description: "有序資料清單。"
  - name: "Replacement"
    type: "Value"
    description: "用來取代無效項目的資料。"
outputs:
  - name: "List"
    type: "Value List"
    description: "有序資料清單。"
  - name: "Count"
    type: "Number"
    description: "被替換的項目總數。"
---

## 使用方式

將 List 與 Replacement 接入。缺值及 NaN、Infinity 等無效數值會被替換，其他項目仍維持原位置；Count 回傳替換筆數。
