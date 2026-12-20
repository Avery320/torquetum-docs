---
title: "Branch"
description: "以完整 Path 從 Data Tree 取出該分支的項目清單。"
groupId: list
group: List
groupOrder: 80
category: "Tree"
order: 40
inputs:
  - name: "Tree"
    type: "Data Tree"
    description: "完整輸入 Data Tree。"
  - name: "Path"
    type: "Text"
    description: "分支路徑，可使用 {0;1} 或 0;1，不是分支排列索引。"
    defaultValue: "{0}"
outputs:
  - name: "List"
    type: "Value List"
    description: "符合 Path 的項目；找不到時為空清單。"
---

## 使用方式

例如 Path `{0;2}` 取出該路徑的項目。輸出是清單，預設放在此節點求值的根分支，不會把原 Path 一起保留。多個 Path 可由上游文字資料逐項查詢。

結果包含正式幾何時支援 Preview 與 Bake，數字或文字不會因此變成可見幾何。

## 輸入限制

路徑需由非負整數與分號組成，空路徑或無效索引會回報錯誤。找不到有效格式的 Path 時沒有資料，不會改取最近分支或依最後一段索引猜測。

## 相關 Node

[Merge](merge.md)、[Graft](graft.md)、[List Item](list-item.md)。
