---
title: "Shear Angle"
description: "以兩個傾斜角沿參考平面的局部 X、Y 方向剪切幾何。"
groupId: transform
group: Transform
groupOrder: 55
category: "Affine"
order: 80
inputs:
  - name: "Geometry"
    type: "Geometry"
    description: "參與運算的幾何。"
  - name: "Plane"
    type: "Plane"
    description: "運算所使用的參考平面。"
  - name: "X Tilt (°)"
    type: "Number"
    description: "X Tilt (°) 的數值。"
    defaultValue: "0"
  - name: "Y Tilt (°)"
    type: "Number"
    description: "Y Tilt (°) 的數值。"
    defaultValue: "0"
outputs:
  - name: "Geometry"
    type: "Geometry"
    description: "參與運算的幾何。"
  - name: "Transform"
    type: "Transform"
    description: "空間變換資料。"
---

## 使用方式

設定 Plane 及 X Tilt、Y Tilt（度），對離開參考平面的部分施加剪切位移。平面上的位置維持不變。Transform 可接至 Transform Geometry 對其他幾何重用同一變換。

## 輸入限制

角度必須能形成有限剪切斜率。
