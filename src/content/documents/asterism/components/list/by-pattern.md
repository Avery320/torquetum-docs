---
title: "Cull Pattern"
description: "以循環的布林 Pattern 篩選各分支，保留對應 true 的項目。"
groupId: list
group: List
groupOrder: 80
category: "Remove"
order: 260
inputs:
  - name: "List"
    type: "Value List"
    description: "待處理的清單；每個 Data Tree 分支獨立操作。"
  - name: "Pattern"
    type: "Value List"
    description: "由 true 或 false 組成的非空清單，每個分支從第一項開始套用。"
    defaultValue: "[false, false, true, true]"
outputs:
  - name: "List"
    type: "Value List"
    description: "操作後的項目清單，保留項目的原有資料型別。"
---

## 使用方式

輸入 `[A, B, C, D, E, F]` 時，預設 Pattern 保留 `[C, D]`。接入 `[true, false]` 時，保留 `[A, C, E]`。輸出沿用原分支路徑。

舊圖的 By Pattern 會顯示為 Cull Pattern。需要同時使用保留與移除的項目時，可接 Dispatch。

## 相關 Node

[Dispatch](dispatch.md)、[Cull Nth](cull-nth.md)、[Cull Index](remove-items.md)、[Geometry 參數](../parameter/geometry.md)。
