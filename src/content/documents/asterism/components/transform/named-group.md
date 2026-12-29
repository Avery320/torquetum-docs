---
title: "Named Group"
description: "將有序的 Geometry 清單組成具有名稱的幾何群組。"
groupId: transform
group: Transform
groupOrder: 55
category: "Group"
order: 410
inputs:
  - name: "Geometry"
    type: "Geometry List"
    description: "參與運算的幾何清單。"
  - name: "Name"
    type: "Text"
    description: "識別名稱。"
    defaultValue: "Group"
outputs:
  - name: "Group"
    type: "Geometry Group"
    description: "Group 的幾何群組。"
---

## 使用方式

接入 Geometry 清單與 Name，Group 保留成員順序及群組名稱，可用於組織後續變換或 Bake 的幾何集合。
