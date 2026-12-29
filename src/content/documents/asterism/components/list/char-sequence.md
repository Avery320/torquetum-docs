---
title: "Char Sequence"
description: "依指定字元集產生循序的文字標籤。"
groupId: list
group: List
groupOrder: 80
category: "Sequence"
order: 540
inputs:
  - name: "Count"
    type: "Number"
    description: "項目數量，至少 0。"
    defaultValue: "10"
  - name: "Character Pool"
    type: "Text"
    description: "依順序使用的字元集合。"
    defaultValue: "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
  - name: "Format"
    type: "Text"
    description: "以 {0} 標示標籤插入位置的格式文字。"
    defaultValue: "{0}"
outputs:
  - name: "List"
    type: "Value List"
    description: "有序資料清單。"
---

## 使用方式

預設 Character Pool 使用大寫英文字母，輸出 A、B 至 Z 之後接 AA、AB。Format 的 {0} 會被標籤取代，例如 Part-{0} 產生 Part-A、Part-B。

## 輸入限制

Character Pool 不可為空，Count 須為非負整數，生成結果受資料量上限約束。
