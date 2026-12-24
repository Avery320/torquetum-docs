---
title: "Point Cylindrical"
description: "以半徑、方位角與高度在指定 Plane 中建立圓柱座標 Point。"
groupId: point
group: Point
groupOrder: 40
category: "Create"
order: 40
inputs:
  - name: "Plane"
    type: "Plane"
    description: "圓柱座標基準，未連線時使用 World XY Plane。"
  - name: "Radius"
    type: "Number"
    description: "局部 XY 平面內從原點到投影點的半徑。"
    defaultValue: "1"
  - name: "Angle (°)"
    type: "Number"
    description: "自局部 X 軸朝 Y 軸計算的角度，單位為度。"
    defaultValue: "0"
  - name: "Height"
    type: "Number"
    description: "沿局部 Z 軸的有號高度。"
    defaultValue: "0"
outputs:
  - name: "Point"
    type: "Point"
    description: "由局部圓柱座標換算出的 Point。"
---

## 使用方式

例如 Radius = 2、Angle = 90°、Height = 3 時，局部點為 (0, 2, 3)。可將 Series 接至 Angle 或 Height 產生圓柱排列的定位點，再用 Polyline 建立路徑。

## 輸入限制

Radius 必須非負，角度及 Height 必須有限。半徑和高度依 Project 長度單位計算。

## 相關 Node

[Point Polar](point-polar.md)、[Point Oriented](point-oriented.md)、[Helix](../curve/helix.md)。
