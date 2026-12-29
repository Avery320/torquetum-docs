---
title: "Bend Deform"
description: "以圓弧起點及切線為基準將幾何彎曲至圓弧方向。"
groupId: transform
group: Transform
groupOrder: 55
category: "Morph"
order: 300
inputs:
  - name: "Geometry"
    type: "Geometry"
    description: "參與運算的幾何。"
  - name: "Bending Arc"
    type: "Curve"
    description: "Bending Arc 的曲線。"
outputs:
  - name: "Geometry"
    type: "Geometry"
    description: "參與運算的幾何。"
---

## 使用方式

接入 Geometry 與 Bending Arc，元件利用圓弧的平面、半徑及起始切線決定彎曲區間與局部位置，可用於將直線排列的形態彎成弧形。

## 輸入限制

Bending Arc 需為有效圓形或圓弧幾何。
