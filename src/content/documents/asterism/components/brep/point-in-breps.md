---
title: "Point In BReps"
description: "依輸入順序找出第一個包含指定點的封閉 BRep。"
groupId: brep
group: BRep
groupOrder: 49
category: "Analysis"
order: 190
inputs:
  - name: "Point"
    type: "Point"
    description: "要分類的空間點。"
    defaultValue: "(0, 0, 0)"
  - name: "BReps"
    type: "BRep List"
    description: "封閉 BRep 的清單。每一項均須有有效的封閉實體。"
  - name: "Strict"
    type: "Boolean"
    description: "開啟時排除邊界點。"
    defaultValue: "false"
outputs:
  - name: "Inside"
    type: "Boolean"
    description: "至少有一項包含該點時為 true。"
  - name: "Index"
    type: "Number"
    description: "第一個命中的 BRep 索引，從 0 起算。全部在外部時為 -1。"
---
