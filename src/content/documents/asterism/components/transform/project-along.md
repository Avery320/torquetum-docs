---
title: "Project Along"
description: "沿指定向量將幾何投影至平面。"
groupId: transform
group: Transform
groupOrder: 55
category: "Affine"
order: 110
inputs:
  - name: "Geometry"
    type: "Geometry"
    description: "參與運算的幾何。"
  - name: "Plane"
    type: "Plane"
    description: "運算所使用的參考平面。"
  - name: "Direction"
    type: "Vector"
    description: "方向向量。"
outputs:
  - name: "Geometry"
    type: "Geometry"
    description: "參與運算的幾何。"
  - name: "Transform"
    type: "Transform"
    description: "空間變換資料。"
---

## 使用方式

接入 Geometry、Plane 及 Direction。元件依指定方向移除平面外分量，回傳投影結果及對應 Transform，適用斜向投影或圖樣映射。

## 輸入限制

Direction 須非零且不能與接收平面平行。
