---
title: "Graft"
description: "將每個項目移到原 Path 下新增的零起算子分支，保留項目資料。"
groupId: list
group: List
groupOrder: 80
category: "Tree"
order: 30
inputs:
  - name: "Tree"
    type: "Data Tree"
    description: "完整輸入 Data Tree。"
outputs:
  - name: "Tree"
    type: "Data Tree"
    description: "每個原項目各在自己的子分支，空分支保留原 Path。"
---

## 使用方式

例如 `{0}` 有 [A, B]，輸出 `{0;0}` 的 [A] 與 `{0;1}` 的 [B]。索引在每個原分支內重新從 0 開始；不是將項目複製成多筆。

結果包含正式幾何時支援 Preview 與 Bake，數字或文字不會因此變成可見幾何。也可在資料 Input 或 Output 的右鍵選單選 Graft。Input 合併接線資料後套用，Output 在節點運算後套用，因此在 Graft Node 的輸出再勾 Graft，會再增加一層。

## 輸入限制

不展開 Geometry Group，也不依型別分組。空分支不增加項目索引，生成 Path 相同時由共用規則合併。與 Flatten 不互為還原操作。

## 相關 Node

[Flatten](flatten.md)、[Merge](merge.md)、[Branch](branch.md)。
