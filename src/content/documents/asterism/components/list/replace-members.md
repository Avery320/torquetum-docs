---
title: "Replace Members"
description: "依搜尋成員與替換值對應表執行清單替換。"
groupId: list
group: List
groupOrder: 80
category: "Sets"
order: 680
inputs:
  - name: "List"
    type: "Value List"
    description: "有序資料清單。"
  - name: "Search"
    type: "Value List"
    description: "欲替換的來源成員。"
  - name: "Replace"
    type: "Value List"
    description: "對應各搜尋成員的替換值。"
outputs:
  - name: "List"
    type: "Value List"
    description: "有序資料清單。"
---

## 使用方式

Search 與 Replace 一一對應。來源中相符的所有成員會被取代為對應資料，其他項目的位置及原有值不變；資料值與結構相等作為比對依據。

## 輸入限制

Search 與 Replace 必須有相同的項目數。
