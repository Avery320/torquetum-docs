---
title: "Merge Faces"
description: "合併相鄰共平面的 BRep 面並回報面數變化。"
groupId: brep
group: BRep
groupOrder: 49
category: "Create"
order: 30
inputs:
  - name: "Surface or BRep"
    type: "Surface or BRep"
    description: "Surface or BRep 的曲面或 BRep。"
outputs:
  - name: "BRep"
    type: "BRep"
    description: "原生 BRep 形體。"
  - name: "Before"
    type: "Number"
    description: "合併前的面數。"
  - name: "After"
    type: "Number"
    description: "合併後的面數。"
---

## 使用方式

將 Surface 或 BRep 接入，元件查找可合併的共平面鄰接面，整理相應邊界。Before 與 After 提供合併前後的面數，可搭配 Deconstruct BRep 觀察拓撲。
