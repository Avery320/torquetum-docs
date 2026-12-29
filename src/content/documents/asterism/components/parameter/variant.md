---
title: "Variant"
description: "將已接線的資料包裝為可傳遞的 Variant 值。"
groupId: parameter
group: Parameter
groupOrder: 30
category: "Util"
order: 250
inputs:
  - name: "Value"
    type: "Value"
    description: "資料值。"
outputs:
  - name: "Value"
    type: "Value"
    description: "求值後的資料值。"
---

## 使用方式

將 Value 接入後可將包裝資料傳遞至 Expression 或 Evaluate 的變數輸入，求值時會讀出包裝的原值。不同資料仍需符合後續元件的型別要求。
