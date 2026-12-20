---
title: "Reverse"
description: "反轉各分支清單的項目排列，不反轉 Curve 方向或 Tree 路徑。"
groupId: list
group: List
groupOrder: 80
category: "Edit"
order: 150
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

[A, B, C] 變為 [C, B, A]。節點先複製清單容器再呼叫原生 reverse，不修改上游清單順序，也不深拷貝每個項目。

## 輸入限制

空清單仍為空。幾何項目的自身方向不變；要反轉曲線請使用 Reverse Curve。

此節點沒有獨立的幾何 Preview 或 Bake；輸出若全是幾何，可再接 Geometry 參數來預覽或 Bake。

## 相關 Node

[Reverse Curve](../curve/reverse-curve.md)、[Shuffle](shuffle.md)、[Geometry 參數](../parameter/geometry.md)。
