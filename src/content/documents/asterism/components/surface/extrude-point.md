---
title: "Extrude Point"
description: "將曲線或面邊界拉伸至指定尖端。"
groupId: surface
group: Surface
groupOrder: 48
category: "Create"
order: 210
inputs:
  - name: "Profile"
    type: "Curve, Surface or single-face BRep"
    description: "Profile 的截面幾何。"
  - name: "Tip"
    type: "Point"
    description: "Tip 的點。"
outputs:
  - name: "Geometry"
    type: "Surface or BRep"
    description: "參與運算的幾何。"
---

## 使用方式

接入 Profile 與 Tip。來源輪廓各邊朝向同一點建立匯聚表面，適合建立錐形或非圓形尖端幾何。

## 輸入限制

尖端位置與截面需能構成有效且非退化的側面。
