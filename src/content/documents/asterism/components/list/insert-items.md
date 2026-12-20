---
title: "Insert Items"
description: "在非負索引位置插入 Items，依項目與索引數量套用配對規則。"
groupId: list
group: List
groupOrder: 80
category: "Add"
order: 180
inputs:
  - name: "List"
    type: "Value List"
    description: "待處理的清單；每個 Data Tree 分支獨立操作。"
  - name: "Items"
    type: "Value List"
    description: "要插入的項目，保留原資料型別。"
  - name: "Indexes"
    type: "Value List"
    description: "可轉為非負整數的插入索引，以原清單位置為基準。"
outputs:
  - name: "List"
    type: "Value List"
    description: "操作後的項目清單，保留項目的原有資料型別。"
---

## 使用方式

- 一個 Item、多個 Indexes：同一項目插入多個位置，核心先排序索引。
- 多個 Items、一個 Index：全部項目依順序插入該位置。
- 多個 Items、同數量 Indexes：逐對插入，Indexes 必須非遞減排序。
- 其他數量不相符時回報錯誤；兩個清單都空時不插入。

索引等於原 List 長度可加在末端。核心依已插入數量調整後續位置，不會覆寫原項目。清單容器複製後操作，不修改上游。

## 輸入限制

索引須非負整數，重複索引可以插入多筆。超過可插入範圍的索引會略過，不自動延伸空白項目。

此節點沒有獨立的幾何 Preview 或 Bake；輸出若全是幾何，可再接 Geometry 參數來預覽或 Bake。

## 相關 Node

[Cull Index](remove-items.md)、[Merge](merge.md)、[Geometry 參數](../parameter/geometry.md)。
