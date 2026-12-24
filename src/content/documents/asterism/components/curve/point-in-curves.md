---
title: "Point In Curves"
description: "依輸入順序查詢哪條封閉曲線的區域包含指定點。"
groupId: curve
group: Curve
groupOrder: 46
category: "Get"
order: 390
inputs:
  - name: "Point"
    type: "Point"
    description: "要分類的空間點，各自投影到每條曲線的平面。"
    defaultValue: "(0, 0, 0)"
  - name: "Curves"
    type: "Curve List"
    description: "一個以上的封閉平面曲線。每條曲線需能界定有效區域。"
outputs:
  - name: "Relationship"
    type: "Number"
    description: "分類值為 0 外部、1 邊界、2 內部。"
  - name: "Index"
    type: "Number"
    description: "第一個內部或邊界命中的曲線索引，從 0 起算。全部在外部時為 -1。"
  - name: "Point"
    type: "Point"
    description: "投影到命中曲線所在的平面。全部在外部時回傳第一條曲線的平面投影。"
---

## 使用方式

曲線重疊時，以清單順序決定先命中的區域。單一邊界可用 [Point In Curve](point-in-curve.md)。
