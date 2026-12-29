---
title: "Prune Tree"
description: "依分支內的項目數量篩選 Data Tree。"
groupId: list
group: List
groupOrder: 80
category: "Tree"
order: 220
inputs:
  - name: "Tree"
    type: "Data Tree"
    description: "完整的 Data Tree。"
  - name: "Minimum"
    type: "Number"
    description: "每個保留分支的最少項目數。"
    defaultValue: "1"
  - name: "Maximum"
    type: "Number"
    description: "每個保留分支的最多項目數。"
    defaultValue: "1000000"
outputs:
  - name: "Tree"
    type: "Data Tree"
    description: "求值後的完整的 Data Tree。"
---

## 使用方式

Minimum 與 Maximum 為包含兩端的項目數範圍。例如 Minimum=2、Maximum=4，只保留含 2 至 4 個項目的分支，保留其原始路徑。

## 輸入限制

Minimum 與 Maximum 須為非負整數。
