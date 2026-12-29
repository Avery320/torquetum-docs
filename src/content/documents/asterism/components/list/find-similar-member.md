---
title: "Find Similar Member"
description: "依資料類型搜尋與指定項目最相似的清單成員。"
groupId: list
group: List
groupOrder: 80
category: "Sets"
order: 650
inputs:
  - name: "List"
    type: "Value List"
    description: "有序資料清單。"
  - name: "Item"
    type: "Value"
    description: "一個資料項目。"
outputs:
  - name: "Member"
    type: "Value"
    description: "最接近的來源成員，沒有相容成員時無資料。"
  - name: "Index"
    type: "Number"
    description: "最接近成員的零起算索引，沒有時為 -1。"
---

## 使用方式

數值比對絕對差、Point 比對歐氏距離、文字比對編輯距離，其他資料比對結構是否相等。相同距離時回傳最先出現的項目。
