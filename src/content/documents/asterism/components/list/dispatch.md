---
title: "Dispatch"
description: "以循環的布林 Pattern 將每個 List 分支分流到 A 和 B。"
groupId: list
group: List
groupOrder: 80
category: "Get"
order: 130
inputs:
  - name: "List"
    type: "Value List"
    description: "待分流的清單，按各分支獨立處理。"
  - name: "Pattern"
    type: "Value List"
    description: "由 true 或 false 組成的非空清單，依序循環套用。"
    defaultValue: "[true, false]"
outputs:
  - name: "A"
    type: "Value List"
    description: "對應 true 的項目，保留原分支路徑與順序。"
  - name: "B"
    type: "Value List"
    description: "對應 false 的項目，保留原分支路徑與順序。"
---

## 使用方式

將 `[A, B, C, D]` 接到 List，並使用預設 Pattern。A 輸出 `[A, C]`，B 輸出 `[B, D]`。每個分支都從 Pattern 的第一項開始比對，兩端都保留分支，即使其中一端的清單為空。

## 相關 Node

[Cull Pattern](by-pattern.md)、[Merge](merge.md)、[Boolean](../parameter/boolean.md)。
