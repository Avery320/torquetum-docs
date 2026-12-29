---
title: "List Item"
description: "以零起算索引取得清單中的單一項目，支援循環索引。"
groupId: list
group: List
groupOrder: 80
category: "Get"
order: 300
inputs:
  - name: "List"
    type: "Value List"
    description: "待處理的清單；每個 Data Tree 分支獨立操作。"
  - name: "Index"
    type: "Number"
    description: "欲取得項目的零起算整數索引。"
    defaultValue: "0"
  - name: "Wrap"
    type: "Boolean"
    description: "依清單長度循環索引。"
    defaultValue: "false"
outputs:
  - name: "Item"
    type: "Value"
    description: "對應的原始項目，不深拷貝或轉換型別。"
---

## 使用方式

Index=0 取得第一項。啟用 Wrap 後，可用 Index=-1 取得最後一項，或用超過清單長度的索引循環取值。各 Data Tree 分支獨立操作。

## 輸入限制

Index 須為整數。未啟用 Wrap 時，超出範圍會回報錯誤；空清單沒有對應項目。

## 相關 Node

[List Length](list-length.md)、[Sub List](sub-list.md)、[Branch](branch.md)。
