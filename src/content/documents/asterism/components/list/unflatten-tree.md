---
title: "Unflatten Tree"
description: "依 Guide 的路徑與各分支長度，將輸入項目順序分配回 Data Tree。"
groupId: list
group: List
groupOrder: 80
category: "Tree"
order: 90
inputs:
  - name: "Tree"
    type: "Data Tree"
    description: "按原路徑與項目順序讀取的資料。"
  - name: "Guide"
    type: "Data Tree"
    description: "提供輸出路徑與各分支的目標長度，可包含空分支。"
outputs:
  - name: "Tree"
    type: "Data Tree"
    description: "採用 Guide 的分支結構並填入 Tree 的項目。"
---

## 使用方式

將 Flatten 後的資料接到 Tree，原始樹接到 Guide。若 Guide 的 `{2;0}`、`{2;4}`、`{2;7}` 長度依次為 2、0、1，輸入 `[A, B, C]` 就會分入 `[A, B]`、`[]`、`[C]`。

Tree 與 Guide 的項目總數必須一致，`null` 也計入。數量不符會回報錯誤。

## 相關 Node

[Flatten](flatten.md)、[Tree Statistics](tree-statistics.md)。
