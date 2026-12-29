---
title: "Deconstruct Matrix"
description: "取得通用矩陣的尺寸及依列排列的數值。"
groupId: math
group: Math
groupOrder: 60
category: "Matrix"
order: 630
inputs:
  - name: "Matrix"
    type: "Matrix"
    description: "矩陣資料。"
outputs:
  - name: "Rows"
    type: "Number"
    description: "列資料。"
  - name: "Columns"
    type: "Number"
    description: "欄資料。"
  - name: "Values"
    type: "Value List"
    description: "資料項目。"
---

## 使用方式

接入 Matrix，輸出 Rows、Columns 與 row-major Values，可用於按索引查詢、編輯或重新建構矩陣。
