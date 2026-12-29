---
title: "Break Field"
description: "將複合向量場依原始場源順序拆成個別 Field。"
groupId: vector
group: Vector
groupOrder: 50
category: "Field"
order: 220
inputs:
  - name: "Field"
    type: "Field"
    description: "可合併及求值的向量場資料。"
outputs:
  - name: "Fields"
    type: "Value List"
    description: "Fields 的資料清單。"
---

## 使用方式

接入 Merge Fields 的合併結果，輸出每個場源所構成的獨立 Field，可個別評估或重新組合。
