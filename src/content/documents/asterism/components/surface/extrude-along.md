---
title: "Extrude Along"
description: "沿 Rail 平移掃掠曲線或面截面並保留來源裁切輪廓。"
groupId: surface
group: Surface
groupOrder: 48
category: "Create"
order: 200
inputs:
  - name: "Profile"
    type: "Curve, Surface or single-face BRep"
    description: "Profile 的截面幾何。"
  - name: "Rail"
    type: "Curve"
    description: "導引曲線。"
outputs:
  - name: "Geometry"
    type: "Surface or BRep"
    description: "參與運算的幾何。"
---

## 使用方式

將 Curve 或有效面 Profile 與 Rail 接入。直線 Rail 可表達等方向的拉伸，曲線 Rail 引導截面的連續掃掠。結果的拓撲依截面及軌道形式決定。
