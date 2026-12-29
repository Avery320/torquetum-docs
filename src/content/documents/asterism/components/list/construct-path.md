---
title: "Construct Path"
description: "由非負整數索引建立 Data Tree 的分支路徑。"
groupId: list
group: List
groupOrder: 80
category: "Tree"
order: 160
inputs:
  - name: "Indices"
    type: "Value List"
    description: "由外層至內層依序排列的路徑索引。"
outputs:
  - name: "Path"
    type: "Text"
    description: "大括號及分號格式的分支路徑。"
---

## 使用方式

例如輸入 [0,2,1]，輸出文字格式 {0;2;1}，可接至 Branch 或 Tree Item 的 Path。

## 輸入限制

各層路徑索引須為非負整數。
