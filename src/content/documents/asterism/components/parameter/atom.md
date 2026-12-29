---
title: "Atom"
description: "將位置、元素、鏈及殘基識別組成 Atom 資料。"
groupId: parameter
group: Parameter
groupOrder: 30
category: "Geometry Data"
order: 340
inputs:
  - name: "Position"
    type: "Point"
    description: "定位資料。"
  - name: "Element"
    type: "Data Tree"
    description: "Element 的資料，保留 Data Tree 分支。"
    defaultValue: "C"
  - name: "Chain"
    type: "Data Tree"
    description: "Chain 的資料，保留 Data Tree 分支。"
    defaultValue: ""
  - name: "Residue"
    type: "Data Tree"
    description: "Residue 的資料，保留 Data Tree 分支。"
    defaultValue: ""
outputs:
  - name: "Atom"
    type: "Value"
    description: "Atom 的資料。"
---

## 使用方式

以 Position 設定位置，Element、Chain、Residue 可輸入文字屬性。輸出 Atom 包含對應的資料結構，供 Atom Data 或資料運算使用。

## 輸入限制

Element 使用大寫開頭、可帶一個小寫字母的有效符號格式。
