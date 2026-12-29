---
title: "Mirror Surface"
description: "依目標曲面的局部切平面對幾何位置進行反射。"
groupId: transform
group: Transform
groupOrder: 55
category: "Morph"
order: 360
inputs:
  - name: "Geometry"
    type: "Geometry"
    description: "參與運算的幾何。"
  - name: "Surface"
    type: "Surface"
    description: "曲面。"
outputs:
  - name: "Geometry"
    type: "Geometry"
    description: "參與運算的幾何。"
---

## 使用方式

接入 Geometry 與 Surface。若為平面曲面則使用平面鏡射；曲面情況按最近位置的局部法向鏡射各對應位置，產生非線性反射形狀。
