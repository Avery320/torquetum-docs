---
title: "Null Item"
description: "判斷資料是否缺值或為不有限的數值。"
groupId: list
group: List
groupOrder: 80
category: "Get"
order: 310
inputs:
  - name: "Value"
    type: "Value"
    description: "資料值。"
outputs:
  - name: "Null"
    type: "Boolean"
    description: "是否為 null 或 undefined。"
  - name: "Invalid"
    type: "Boolean"
    description: "是否缺值或為非有限數值。"
  - name: "Reason"
    type: "Text"
    description: "無效原因，有效資料回傳空字串。"
---

## 使用方式

接入 Value。Null 為缺值判斷，Invalid 於缺值或非有限數值時為 true，Reason 提供原因。數值 0、布林 false 與空字串仍是有效資料。
