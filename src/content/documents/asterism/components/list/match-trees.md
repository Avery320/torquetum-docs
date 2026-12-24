---
title: "Match Trees"
description: "將兩份 Data Tree 依分支與項目配對，輸出長度和路徑對應的兩組資料。"
groupId: list
group: List
groupOrder: 80
category: "Tree"
order: 150
inputs:
  - name: "A"
    type: "Data Tree"
    description: "第一份完整 Data Tree。"
  - name: "B"
    type: "Data Tree"
    description: "第二份完整 Data Tree。"
  - name: "Matching"
    type: "Select"
    description: "項目配對方式，使用單一 Longest、Shortest 或 Cross Reference 選項。"
    defaultValue: "Longest"
    options: "Longest / Shortest / Cross Reference。接線值依序為 longest / shortest / cross。"
outputs:
  - name: "A"
    type: "Data Tree"
    description: "配對後 A 的 Data Tree。"
  - name: "B"
    type: "Data Tree"
    description: "配對後 B 的 Data Tree，分支與項目位置均對應 A。"
---

## 使用方式

Longest 重複較短清單的最後一項，Shortest 採較短清單的項目數，Cross Reference 產生所有 A、B 的組合。例如 A = [1, 2]、B = [10, 20, 30]，三種方式分別產生 3、2、6 組。

一般分支依數值排序後的位置配對，以分支較多的 Tree 作為路徑基準，較短的 Tree 延用最後分支。只有根分支 {0} 的 Tree 可共用至其他分支。若 Tree 同時含根分支與其他路徑，依相同路徑配對並使用根分支作為缺少路徑時的備用資料。

## 輸入限制

任一分支缺少項目時，對應輸出為空分支。Cross Reference 的組合數受資料量限制。

## 相關 Node

[Simplify Tree](simplify-tree.md)、[Merge](merge.md)、[Tree Statistics](tree-statistics.md)。
