---
title: "Point In BRep"
description: "判斷一個點是否位於封閉實體內。"
groupId: brep
group: BRep
groupOrder: 49
category: "Analysis"
order: 180
inputs:
  - name: "Point"
    type: "Point"
    description: "要分類的空間點。"
    defaultValue: "(0, 0, 0)"
  - name: "BRep"
    type: "BRep"
    description: "由一個或多個封閉實體組成的 BRep。"
  - name: "Strict"
    type: "Boolean"
    description: "開啟時只接受嚴格位於內部的點。"
    defaultValue: "false"
outputs:
  - name: "Inside"
    type: "Boolean"
    description: "內部為 true。邊界點依 Strict 設定判定。"
---

## 使用方式

Strict 為 false 時，邊界也算在內。開放曲面或未封閉的外殼會回報錯誤。
