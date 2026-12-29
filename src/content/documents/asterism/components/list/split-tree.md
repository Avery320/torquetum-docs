---
title: "Split Tree"
description: "根據一組路徑遮罩將 Data Tree 分為符合與不符合的分支。"
groupId: list
group: List
groupOrder: 80
category: "Tree"
order: 250
inputs:
  - name: "Tree"
    type: "Data Tree"
    description: "完整的 Data Tree。"
  - name: "Masks"
    type: "Text Tree"
    description: "一組 Path Compare 格式的路徑遮罩。"
    defaultValue: "{0;*}"
outputs:
  - name: "Match"
    type: "Data Tree"
    description: "符合任一遮罩的完整分支。"
  - name: "Rest"
    type: "Data Tree"
    description: "未符合所有遮罩條件的其餘分支。"
---

## 使用方式

接入 Tree 與一個或多個 Masks，例如 {0;*} 與 {2;?}。符合任一遮罩的分支進入 Match，其餘進入 Rest，兩組輸出皆保留來源路徑及資料順序。
