---
title: "Cull Index"
description: "依從 0 起算的索引刪除各分支清單的項目，可選擇循環換算越界索引。"
groupId: list
group: List
groupOrder: 80
category: "Remove"
order: 270
inputs:
  - name: "List"
    type: "Value List"
    description: "待處理的清單；每個 Data Tree 分支獨立操作。"
  - name: "Indices"
    type: "Value List"
    description: "對應原始分支位置的整數索引。多個索引指向同一項時，只刪除一次。"
  - name: "Wrap"
    type: "Boolean"
    description: "開啟時依分支長度循環換算索引。關閉時略過越界索引並顯示警告。"
    defaultValue: "false"
outputs:
  - name: "List"
    type: "Value List"
    description: "操作後的項目清單，保留項目的原有資料型別。"
---

## 使用方式

對 `[A, B, C, D]` 指定 `[1, 1]`，只移除 B，得到 `[A, C, D]`。開啟 Wrap 後，`[-1, 5]` 會換算成 `[3, 1]`，得到 `[A, C]`。空的 Indices 清單會保留該分支的所有項目。

舊圖的 Remove Items 會顯示為 Cull Index。

## 相關 Node

[Cull Nth](cull-nth.md)、[Cull Pattern](by-pattern.md)、[List Item](list-item.md)、[Insert Items](insert-items.md)。
