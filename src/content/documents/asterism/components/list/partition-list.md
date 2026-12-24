---
title: "Partition List"
description: "依固定 Size 將各 List 分支拆成子分支，保留最後一組剩餘項目。"
groupId: list
group: List
groupOrder: 80
category: "Edit"
order: 220
inputs:
  - name: "List"
    type: "Value List"
    description: "待分組的清單，按各分支獨立處理。"
  - name: "Size"
    type: "Number"
    description: "每組的目標項目數，須為正整數。"
    defaultValue: "2"
outputs:
  - name: "Tree"
    type: "Data Tree"
    description: "每組各占一個子分支，末組可以短於 Size。"
---

## 使用方式

將根分支 `{0}` 的 `[A, B, C, D, E]` 以 Size 2 分組，依序得到 `{0;0;0}` 的 `[A, B]`、`{0;0;1}` 的 `[C, D]` 與 `{0;0;2}` 的 `[E]`。若需要按組內位置重新分組，可再接 Flip Matrix。

## 相關 Node

[Flip Matrix](flip-matrix.md)、[Sub List](sub-list.md)。
