---
title: "Field"
description: "接收並驗證向量場資料，供後續 Field 運算使用。"
groupId: parameter
group: Parameter
groupOrder: 30
category: "Geometry Data"
order: 360
inputs:
  - name: "Field"
    type: "Field"
    description: "可合併及求值的向量場資料。"
outputs:
  - name: "Field"
    type: "Field"
    description: "可合併及求值的向量場資料。"
---

## 使用方式

將 Point Charge、Spin Force、Merge Fields 等產生的 Field 接入，元件沿用共用 Field 契約回傳有效場資料。
