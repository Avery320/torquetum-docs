---
title: "Solid Intersection"
description: "取得 A 聯集與 B 聯集的實體交集。"
groupId: brep
group: BRep
groupOrder: 49
category: "Boolean"
order: 280
inputs:
  - name: "Breps A"
    type: "BRep List"
    description: "非空第一組實體。"
  - name: "Breps B"
    type: "BRep List"
    description: "非空第二組實體。"
outputs:
  - name: "Result"
    type: "BRep"
    description: "保存來源與布林操作定義的正式 BRep。"
---

## 使用方式

每組先聯集，再取兩組共同範圍；不是對全部項目逐一取共同交集。A、B 都不可為空。 結果可 Preview、Bake，或以 Deconstruct BRep 讀取新拓撲。

## 輸入限制

需要核心能重建並進行實體布林的有效 BRep。節點不會修補開放殼體，也不會把 Mesh 或 Surface 自動轉為實體。沒有有效結果或建模失敗時，後續網格化也可能回報錯誤，不保證以空模型代替。

## 相關 Node

[Solid Union](solid-union.md)、[Solid Difference](solid-difference.md)、[Solid Intersection](solid-intersection.md)、[Deconstruct BRep](deconstruct-brep.md)。
