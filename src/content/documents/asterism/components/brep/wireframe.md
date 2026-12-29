---
title: "BRep Wireframe"
description: "取得原生形體邊線及各面的裁切等參線。"
groupId: brep
group: BRep
groupOrder: 49
category: "Get"
order: 180
inputs:
  - name: "Surface or BRep"
    type: "Surface or BRep"
    description: "Surface or BRep 的曲面或 BRep。"
  - name: "Iso Density"
    type: "Number"
    description: "Iso Density 的數值，範圍 -1 至 99。"
    defaultValue: "1"
outputs:
  - name: "Curves"
    type: "Curve List"
    description: "曲線清單。"
---

## 使用方式

接入精確 Surface 或 BRep，Iso Density 控制額外 U/V 等參線密度。-1 僅輸出原始邊，各等參線依面裁切範圍截取。

## 輸入限制

Iso Density 為 -1 至 99 的整數。
