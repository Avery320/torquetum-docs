---
title: "Clean Tree"
description: "清除 Data Tree 的空項目，可一併移除非有限數字與空分支。"
groupId: list
group: List
groupOrder: 80
category: "Tree"
order: 60
inputs:
  - name: "Tree"
    type: "Data Tree"
    description: "待清理的 Data Tree。"
  - name: "Clean Invalid"
    type: "Boolean Tree"
    description: "開啟時移除 NaN 和正負無限值。接線時提供一個布林值套用至整棵樹。"
    defaultValue: "true"
  - name: "Clean Empty"
    type: "Boolean Tree"
    description: "開啟時移除清理後沒有項目的分支。接線時提供一個布林值套用至整棵樹。"
    defaultValue: "false"
outputs:
  - name: "Tree"
    type: "Data Tree"
    description: "清理結果，依保留項目的原分支與相對順序輸出。"
---

## 使用方式

`[null, 0, false, "", NaN]` 使用預設選項會得到 `[0, false, ""]`。只剩空項目的分支會變成空分支。需要移除這些路徑時，開啟 Clean Empty。

## 相關 Node

[Flip Matrix](flip-matrix.md)、[Tree Statistics](tree-statistics.md)。
