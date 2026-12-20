---
title: "Merge"
description: "依輸入插孔順序合併 Data Tree，同 Path 的項目接續，不同 Path 保留。"
groupId: list
group: List
groupOrder: 80
category: "Tree"
order: 10
inputs:
  - name: "Tree 0"
    type: "Data Tree"
    description: "第一個動態樹輸入。"
  - name: "Tree 1"
    type: "Data Tree"
    description: "第二個動態樹輸入；接上最後一個插孔時會再新增下一個。"
outputs:
  - name: "Tree"
    type: "Data Tree"
    description: "相同 Path 合併項目後的正式 Data Tree，Path 依數值順序排列。"
---

## 使用方式

初始有 Tree 0、Tree 1。接上最後一個插孔時自動增加 Tree 2 等後續輸入；取消連線後縮減多餘尾端，仍至少保留兩個插孔及需要的空白尾端。

同一路徑的項目依插孔由上至下接續，不會依輸入編號額外增加路徑層級。不同 Path 保持各自分支，不會自動 Flatten 或 Graft。

結果包含正式幾何時支援 Preview 與 Bake，數字或文字不會因此變成可見幾何。 本節點合併的是資料，不是幾何布林、焊接或實體聯集。

## 範例

兩個輸入的 `{0}` 分別為 [A, B] 與 [C]，輸出 `{0}` 為 [A, B, C]。需要讓每個項目各自成分支時，再接 Graft。

## 相關 Node

[Entwine](entwine.md)、[Flatten](flatten.md)、[Graft](graft.md)、[Branch](branch.md)、[Geometry 參數](../parameter/geometry.md)。
