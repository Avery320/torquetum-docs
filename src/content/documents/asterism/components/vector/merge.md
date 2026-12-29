---
title: "Merge Fields"
description: "將多個向量場的各場源合併並疊加其作用。"
groupId: vector
group: Vector
groupOrder: 50
category: "Field"
order: 210
inputs:
  - name: "Fields"
    type: "Value List"
    description: "Fields 的資料清單。"
outputs:
  - name: "Field"
    type: "Field"
    description: "可合併及求值的向量場資料。"
---

## 使用方式

接入 Point Charge、Spin Force 或其他 Field 的清單。合併後每次求值會取得各有效場源向量的總和，可將結果接 Field Line 或 Field Section。
