---
title: "Tree Statistics"
description: "檢查 Data Tree 的路徑、各分支的項目數與分支總數。"
groupId: list
group: List
groupOrder: 80
category: "Tree"
order: 70
inputs:
  - name: "Tree"
    type: "Data Tree"
    description: "要檢查的完整 Data Tree。"
outputs:
  - name: "Paths"
    type: "Text List"
    description: "依路徑順序輸出文字，例如 {0;2}。"
  - name: "Lengths"
    type: "Number List"
    description: "與 Paths 一一對應的分支長度，空分支的長度為 0。"
  - name: "Count"
    type: "Number"
    description: "包含空分支在內的分支總數。"
---

## 使用方式

將 Paths 接到 Branch 的 Path，再把原 Tree 接到 Branch 的 Tree，就能取出所列路徑的項目。`null` 仍占一個項目位置，需要統計清理後的長度時，可先接 Clean Tree。

## 相關 Node

[Branch](branch.md)、[Clean Tree](clean-tree.md)、[List Length](list-length.md)。
