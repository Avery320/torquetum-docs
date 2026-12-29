---
title: "Shift Paths"
description: "依整數偏移量增加或移除 Data Tree 路徑尾端的層級。"
groupId: list
group: List
groupOrder: 80
category: "Tree"
order: 120
inputs:
  - name: "Tree"
    type: "Data Tree"
    description: "要調整路徑的完整 Data Tree。"
  - name: "Offset"
    type: "Number Tree"
    description: "有號整數偏移量，正數在尾端增加對應數量的 0，負數移除尾端層級。全樹共用單一值。"
    defaultValue: "-1"
outputs:
  - name: "Tree"
    type: "Data Tree"
    description: "調整路徑後的 Data Tree，碰撞分支按原順序合併。"
---

## 使用方式

例如 `{0;2;4}` 設 Offset = -1 會變成 `{0;2}`，設 Offset = 2 會成為 `{0;2;4;0;0}`。Offset = 0 時維持原結構。移除全部路徑索引的分支歸到 `{0}`。

## 輸入限制

Offset 必須是整數，新增層級數與分支數受資料量限制。

## 相關 Node

[Simplify Tree](simplify-tree.md)、[Trim Tree](trim-tree.md)、[Replace Paths](replace-paths.md)。
