---
title: "Solid Difference"
description: "從 A 的聯集扣除所有 B。"
groupId: brep
group: BRep
groupOrder: 49
category: "Boolean"
order: 270
inputs:
  - name: "Breps A"
    type: "BRep List"
    description: "非空主體集合。"
  - name: "Breps B"
    type: "BRep List"
    description: "非空扣除集合。"
outputs:
  - name: "Result"
    type: "BRep"
    description: "保存來源與布林操作定義的正式 BRep。"
---

## 使用方式

A 先做聯集，再依核心差集扣除 B 集合；不是依項目索引逐對相減。A、B 都不可為空。 結果可 Preview、Bake，或以 Deconstruct BRep 讀取新拓撲。

## 輸入限制

需要核心能重建並進行實體布林的有效 BRep。節點不會修補開放殼體，也不會把 Mesh 或 Surface 自動轉為實體。沒有有效結果或建模失敗時，後續網格化也可能回報錯誤，不保證以空模型代替。

## 相關 Node

[Solid Union](solid-union.md)、[Solid Difference](solid-difference.md)、[Solid Intersection](solid-intersection.md)、[Deconstruct BRep](deconstruct-brep.md)。
