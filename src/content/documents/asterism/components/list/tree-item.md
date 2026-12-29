---
title: "Tree Item"
description: "依完整分支 Path 及索引取得單一資料，可設定循環索引。"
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
    description: "分支內零起算整數索引。"
    defaultValue: "0"
  - name: "Wrap"
    type: "Boolean"
    description: "啟用時，按目標分支長度循環索引。"
    defaultValue: "false"
outputs:
  - name: "Value"
    type: "Value"
    description: "尋找到的原始資料項目，可為數值或幾何。"
---

## 使用方式

若 {0;2} 分支為 [A,B,C]，Path={0;2}、Index=1 取得 B。啟用 Wrap 後 Index=-1 取得 C，Index=3 取得 A。

## 輸入限制

Index 須為整數。未啟用 Wrap 時，路徑或索引不存在便無對應資料。

## 相關 Node

[Branch](branch.md)、[List Item](list-item.md)、[Tree Statistics](tree-statistics.md)。
