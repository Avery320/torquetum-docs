---
title: "Item Index"
description: "找出清單中第一個與指定項目資料結構相等的位置。"
groupId: list
group: List
groupOrder: 80
category: "Get"
order: 290
inputs:
  - name: "List"
    type: "Value List"
    description: "有序資料清單。"
  - name: "Item"
    type: "Value"
    description: "一個資料項目。"
outputs:
  - name: "Index"
    type: "Number"
    description: "首個相符位置，找不到時為 -1。"
---

## 使用方式

將 List 與 Item 接入。相同類別的數值、文字或結構相同的資料可配對，Index 回傳零起算位置。若需全部位置使用 Member Index。
