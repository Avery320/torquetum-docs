---
title: "Trim Tree"
description: "從分支路徑尾端裁去指定層數，將裁切後路徑相同的分支合併。"
groupId: list
group: List
groupOrder: 80
category: "Tree"
order: 80
inputs:
  - name: "Tree"
    type: "Data Tree"
    description: "待裁切分支路徑的 Data Tree。"
  - name: "Depth"
    type: "Number Tree"
    description: "要移除的路徑層數，須為非負整數。接線時提供一個數值套用至整棵樹。"
    defaultValue: "1"
outputs:
  - name: "Tree"
    type: "Data Tree"
    description: "裁切後的 Data Tree。同路徑的項目依原分支順序接續。"
---

## 使用方式

`{2;0}` 的 `[A, B]` 和 `{2;4}` 的 `[C]` 在 Depth 為 1 時合併成 `{2}` 的 `[A, B, C]`。Depth 為 0 時回傳原樹。路徑裁到沒有剩餘層級時，項目進入根分支 `{0}`。

## 相關 Node

[Merge](merge.md)、[Flatten](flatten.md)、[Tree Statistics](tree-statistics.md)。
