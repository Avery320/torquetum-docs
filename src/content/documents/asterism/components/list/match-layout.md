---
title: "Match Tree"
description: "依另一個 Data Tree 的路徑或項目分布重組來源資料。"
groupId: list
group: List
groupOrder: 80
category: "Tree"
order: 190
inputs:
  - name: "Tree"
    type: "Data Tree"
    description: "完整的 Data Tree。"
  - name: "Guide"
    type: "Data Tree"
    description: "提供目標路徑及分支分布的資料樹。"
outputs:
  - name: "Tree"
    type: "Data Tree"
    description: "求值後的完整的 Data Tree。"
---

## 使用方式

Tree 和 Guide 分支數相同時，按順序將來源各分支改用 Guide 的路徑，保留來源各分支長度。分支數不同時，將來源項目依 Guide 的各路徑及分支長度重新配置。

## 輸入限制

分支數不同時，來源與 Guide 的總項目數必須相同。
