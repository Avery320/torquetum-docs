---
title: "Mirror Curve"
description: "依指定曲線上的最近位置反射幾何。"
groupId: transform
group: Transform
groupOrder: 55
category: "Morph"
order: 370
inputs:
  - name: "Geometry"
    type: "Geometry"
    description: "參與運算的幾何。"
  - name: "Curve"
    type: "Curve"
    description: "曲線。"
  - name: "Extend End Tangents"
    type: "Boolean"
    description: "Extend End Tangents 的布林值。"
    defaultValue: "false"
outputs:
  - name: "Geometry"
    type: "Geometry"
    description: "參與運算的幾何。"
---

## 使用方式

將 Geometry 與參考 Curve 接入。Extend End Tangents 開啟時對靠近曲線端點的幾何可利用端點切向延伸作為反射基準。適用於沿曲線建立鏡射形變。
