---
title: "Key/Value Search"
description: "依查詢鍵搜尋關聯清單中的所有對應值與索引。"
groupId: list
group: List
groupOrder: 80
category: "Sets"
order: 660
inputs:
  - name: "Keys"
    type: "Value List"
    description: "可重複的查詢鍵清單。"
  - name: "Values"
    type: "Value List"
    description: "與各鍵一一對應的資料。"
  - name: "Query"
    type: "Value List"
    description: "欲依序搜尋的鍵。"
outputs:
  - name: "Values"
    type: "Data Tree"
    description: "每個查詢鍵所對應的資料樹分支。"
  - name: "Indices"
    type: "Data Tree"
    description: "各相符資料的原始索引樹。"
---

## 使用方式

Keys 與 Values 一一對應。Query 可輸入多個查詢鍵，每個鍵各自建立一個分支，保存所有符合鍵的 Values 和 Indices。查無結果時分支為空。

## 輸入限制

Keys 與 Values 必須同長度。
