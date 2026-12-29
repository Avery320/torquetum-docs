---
title: "Value List"
description: "由預存的名稱和值配對中選擇一筆輸出。"
groupId: parameter
group: Parameter
groupOrder: 30
category: "Create"
order: 90
outputs:
  - name: "Value"
    type: "Value"
    description: "求值後的資料值。"
controls:
  - name: "Choices"
    type: "Text"
    description: "可選名稱與對應值的 JSON 配對清單。"
    defaultValue: "[[\"First\",0],[\"Second\",1]]"
  - name: "Value"
    type: "Select"
    description: "目前選取的選項索引。"
    defaultValue: "0"
---

## 使用方式

Choices 使用名稱、值成對的清單，例如 [["Low",1],["High",3]]。設定後在 Value 下拉控制項選擇名稱，輸出其對應的資料值。

## 輸入限制

Choices 必須為有效 JSON 清單，每個項目包含文字名稱及一個值，選取位置須存在。
