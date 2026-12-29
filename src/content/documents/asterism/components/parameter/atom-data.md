---
title: "Atom Data"
description: "拆解 Atom 的位置與元素、鏈及殘基資料。"
groupId: parameter
group: Parameter
groupOrder: 30
category: "Geometry Data"
order: 350
inputs:
  - name: "Atom"
    type: "Value"
    description: "Atom 的資料。"
outputs:
  - name: "Position"
    type: "Point"
    description: "定位資料。"
  - name: "element"
    type: "Value"
    description: "element 的資料。"
  - name: "chain"
    type: "Value"
    description: "chain 的資料。"
  - name: "residue"
    type: "Value"
    description: "residue 的資料。"
  - name: "attributes"
    type: "Value"
    description: "包含位置及各屬性的完整 Atom 資料。"
---

## 使用方式

將 Atom 接入即可讀出個別屬性，Attributes 回傳完整的原子資料。Position 可連接 Point 或幾何元件。
