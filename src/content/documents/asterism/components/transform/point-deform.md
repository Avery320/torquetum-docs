---
title: "Point Deform"
description: "依匹配的控制點及位移向量更新幾何控制網格或共用頂點。"
groupId: transform
group: Transform
groupOrder: 55
category: "Morph"
order: 310
inputs:
  - name: "Geometry"
    type: "Geometry"
    description: "參與運算的幾何。"
  - name: "Points"
    type: "Point List"
    description: "依輸入次序排列的點。"
  - name: "Displacements"
    type: "Vector List"
    description: "Displacements 的向量清單。"
outputs:
  - name: "Geometry"
    type: "Geometry"
    description: "參與運算的幾何。"
---

## 使用方式

將要變形的 Geometry、控制 Points 與各自的 Displacements 接入。元件比對可編輯的控制位置並移動對應控制點，保留其餘的控制資料。

## 輸入限制

每個相異控制點須有一個對應的有限位移向量。
