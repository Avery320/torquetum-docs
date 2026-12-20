---
title: "Flip Matrix"
description: "交換同一父路徑下各分支的列與欄，讓每欄成為一個新分支。"
groupId: list
group: List
groupOrder: 80
category: "Tree"
order: 50
inputs:
  - name: "Tree"
    type: "Data Tree"
    description: "每個分支是一列。同一父路徑下的分支組成一張矩陣。"
outputs:
  - name: "Tree"
    type: "Data Tree"
    description: "轉置結果保留父路徑，最後一段索引從 0 開始編列。"
---

## 使用方式

輸入 `{0;2;0}` 的 `[A, B]` 和 `{0;2;1}` 的 `[C]`，輸出同兩條路徑的 `[A, C]` 和 `[B, null]`。較短的列以 `null` 補齊，其他父路徑下的網格各自轉置。

轉置後的總格數上限為 100 萬。需要移除缺格時，可再接 Clean Tree。

## 相關 Node

[Clean Tree](clean-tree.md)、[Partition List](partition-list.md)、[Divide Surface](../surface/divide-surface.md)、[Square Grid](../vector/square-grid.md)。
