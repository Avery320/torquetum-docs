---
title: "To Fixed"
description: "使用 Number.toFixed 將數值格式化為固定小數位文字。"
groupId: math
group: Math
groupOrder: 60
category: "Operations"
order: 110
inputs:
  - name: "Number"
    type: "Number"
    description: "要格式化的有限數值。"
    defaultValue: "1"
  - name: "Decimal Places"
    type: "Number"
    description: "通常使用 0 至 100 的整數；依 JavaScript toFixed 規則處理。"
    defaultValue: "2"
outputs:
  - name: "Text"
    type: "Text"
    description: "格式化文字，通常保留指定小數位與結尾 0。"
---

## 使用方式

例如 Number 5、Decimal Places 3，輸出文字「5.000」。輸出是 Text，不能當作同型別 Number 直接繼續計算；需要數字取整請使用 Round To Decimals。

## 輸入限制

節點先驗證有限數值，再交由 JavaScript toFixed。非整數位數依其整數轉換規則處理，超出有效位數範圍會出錯。絕對值達 1e21 等情況可能使用科學記號，不保證所有數字都顯示為一般固定小數格式。

## 相關 Node

[Round To Decimals](round-to-decimals.md)、[Panel](../parameter/panel.md)。
