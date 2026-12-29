---
title: "Text Split"
description: "依指定的分隔字元集合將文字拆成清單。"
groupId: list
group: List
groupOrder: 80
category: "Text"
order: 840
inputs:
  - name: "Text"
    type: "Text"
    description: "文字內容。"
    defaultValue: ""
  - name: "Separators"
    type: "Text"
    description: "用於切分的各個分隔字元。"
    defaultValue: ","
outputs:
  - name: "List"
    type: "Value List"
    description: "依文字順序拆出的片段清單，保留空片段。"
---

## 使用方式

Separators=",;" 表示逗號或分號任一字元皆可切分。例如 A,B;;C 會得到 [A,B,"",C]，保留相鄰分隔符造成的空欄位。
