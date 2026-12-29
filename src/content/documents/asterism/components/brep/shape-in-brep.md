---
title: "Shape In BRep"
description: "判斷幾何與封閉 BRep 區域的空間關係。"
groupId: brep
group: BRep
groupOrder: 49
category: "Analysis"
order: 300
inputs:
  - name: "Closed BRep"
    type: "BRep"
    description: "Closed BRep 的BRep。"
  - name: "Shape"
    type: "Geometry"
    description: "參與幾何運算的形體。"
outputs:
  - name: "Relation"
    type: "Number"
    description: "0 為內部，1 為相交，2 為外部。"
---

## 使用方式

將封閉 BRep 作為區域，再接入 Point、Curve 或其他 Shape。Relation 為 0 表示位於內部、1 表示相交、2 表示位於外部。可用此整數結果進行資料分類。

## 輸入限制

參考 BRep 須構成有效封閉區域。
