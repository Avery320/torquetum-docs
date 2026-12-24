---
title: "Tree Item"
description: "依完整分支 Path 與零起算 Index 讀取 Data Tree 的單一項目。"
groupId: list
group: List
groupOrder: 80
category: "Tree"
order: 140
inputs:
  - name: "Tree"
    type: "Data Tree"
    description: "供查詢的完整 Data Tree。"
  - name: "Path"
    type: "Text"
    description: "目標分支路徑，例如 {0;2}。"
    defaultValue: "{0}"
  - name: "Index"
    type: "Number"
    description: "分支內的項目索引，從 0 開始。"
    defaultValue: "0"
outputs:
  - name: "Value"
    type: "Value"
    description: "尋找到的原始資料項目，可為數值或幾何。"
---

## 使用方式

若 `{0;2}` 分支包含 [A, B, C]，Path = `{0;2}`、Index = 1 時會輸出 B。結果可直接接入對應的幾何或資料操作。

## 輸入限制

Index 必須為非負整數。路徑不存在或超出分支項目範圍時沒有對應資料。

## 相關 Node

[Branch](branch.md)、[List Item](list-item.md)、[Tree Statistics](tree-statistics.md)。
