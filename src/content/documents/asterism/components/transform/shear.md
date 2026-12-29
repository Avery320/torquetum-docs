---
title: "Shear"
description: "由參考平面、控制點及目標點建立剪切變換。"
groupId: transform
group: Transform
groupOrder: 55
category: "Affine"
order: 90
inputs:
  - name: "Geometry"
    type: "Geometry"
    description: "參與運算的幾何。"
  - name: "Plane"
    type: "Plane"
    description: "運算所使用的參考平面。"
  - name: "Grip"
    type: "Point"
    description: "作為剪切基準的控制位置。"
  - name: "Target"
    type: "Point"
    description: "控制位置剪切後的目標位置。"
outputs:
  - name: "Geometry"
    type: "Geometry"
    description: "參與運算的幾何。"
  - name: "Transform"
    type: "Transform"
    description: "空間變換資料。"
---

## 使用方式

Plane 定義固定基準，Grip 為平面外的控制位置，Target 決定剪切後的對應位置。產生 Geometry 與可重用的 Transform。

## 輸入限制

Grip 須能相對基準平面建立有效的剪切位移。
