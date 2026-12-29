---
title: "Project"
description: "將幾何正交投影至指定平面。"
groupId: transform
group: Transform
groupOrder: 55
category: "Affine"
order: 100
inputs:
  - name: "Geometry"
    type: "Geometry"
    description: "參與運算的幾何。"
  - name: "Plane"
    type: "Plane"
    description: "運算所使用的參考平面。"
outputs:
  - name: "Geometry"
    type: "Geometry"
    description: "參與運算的幾何。"
  - name: "Transform"
    type: "Transform"
    description: "空間變換資料。"
---

## 使用方式

接入 Geometry 和 Plane，元件沿平面法向投影來源。對實體或曲面可使用離散幾何取得投影範圍，並回傳共用投影 Transform。可用於形成平面輪廓或去除高度分量。
