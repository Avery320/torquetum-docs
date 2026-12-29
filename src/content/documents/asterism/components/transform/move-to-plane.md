---
title: "Move To Plane"
description: "沿平面法向平移幾何至首次接觸指定平面。"
groupId: transform
group: Transform
groupOrder: 55
category: "Affine"
order: 140
inputs:
  - name: "Geometry"
    type: "Geometry"
    description: "參與運算的幾何。"
  - name: "Plane"
    type: "Plane"
    description: "運算所使用的參考平面。"
  - name: "Above"
    type: "Boolean"
    description: "Above 的布林值。"
    defaultValue: "true"
  - name: "Below"
    type: "Boolean"
    description: "Below 的布林值。"
    defaultValue: "true"
outputs:
  - name: "Geometry"
    type: "Geometry"
    description: "參與運算的幾何。"
  - name: "Transform"
    type: "Transform"
    description: "空間變換資料。"
---

## 使用方式

Plane 為接觸基準。Above 與 Below 控制是否移動完全位於正側或負側的形體；若已穿越平面則維持位置。可將物件放到工作台或基準平面。
