---
title: "Text Distance"
description: "計算兩段文字間的 Levenshtein 編輯距離。"
groupId: list
group: List
groupOrder: 80
category: "Text"
order: 800
inputs:
  - name: "Text"
    type: "Text"
    description: "文字內容。"
    defaultValue: ""
  - name: "Other"
    type: "Text"
    description: "Other 的文字。"
    defaultValue: ""
  - name: "Case sensitive"
    type: "Boolean"
    description: "Case sensitive 的布林值。"
    defaultValue: "true"
outputs:
  - name: "Distance"
    type: "Number"
    description: "將一段文字轉至另一段所需的最少編輯次數。"
---

## 使用方式

每個 Unicode 字碼點的新增、刪除或替換各計一次。例如 cat 與 cut 距離為 1，相同文字距離為 0。Case sensitive 可設定是否比較大小寫。
