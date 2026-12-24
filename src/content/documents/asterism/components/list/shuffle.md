---
title: "Shuffle"
description: "使用原生隨機洗牌重新排列各分支的項目，不改變項目內容。"
groupId: list
group: List
groupOrder: 80
category: "Edit"
order: 210
inputs:
  - name: "List"
    type: "Value List"
    description: "待處理的清單；每個 Data Tree 分支獨立操作。"
outputs:
  - name: "List"
    type: "Value List"
    description: "操作後的項目清單，保留項目的原有資料型別。"
---

## 使用方式

重新求值時可能得到不同順序，沒有 Seed 輸入，也不保證每次都與上次不同。

清單容器先複製，因此不修改上游順序；項目本身仍是原資料，不深拷貝。

## 輸入限制

空清單或單一項目保持原樣。這不是可重現的 Random Numbers 種子序列，也不會自動按時間持續洗牌。

此節點沒有獨立的幾何 Preview 或 Bake；輸出若全是幾何，可再接 Geometry 參數來預覽或 Bake。

## 相關 Node

[Reverse](reverse.md)、[Random Numbers](../math/random-numbers.md)、[Geometry 參數](../parameter/geometry.md)。
