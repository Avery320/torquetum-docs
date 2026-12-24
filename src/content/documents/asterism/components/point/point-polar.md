---
title: "Point Polar"
description: "以距離、方位角與仰角在指定 Plane 中建立球面座標 Point。"
groupId: point
group: Point
groupOrder: 40
category: "Create"
order: 30
inputs:
  - name: "Plane"
    type: "Plane"
    description: "角度與原點的座標基準，預設為 World XY Plane。"
  - name: "Radius"
    type: "Number"
    description: "從 Plane 原點到 Point 的距離。"
    defaultValue: "1"
  - name: "Angle (°)"
    type: "Number"
    description: "在局部 XY 平面內自 X 軸朝 Y 軸計算的方位角，單位為度。"
    defaultValue: "0"
  - name: "Elevation (°)"
    type: "Number"
    description: "相對局部 XY 平面的仰角，單位為度。"
    defaultValue: "0"
outputs:
  - name: "Point"
    type: "Point"
    description: "由局部球面座標換算出的 Point。"
---

## 使用方式

Radius 設為 2、Angle 設為 90°、Elevation 設為 0°，會得到局部座標 (0, 2, 0)。Elevation 設為 90° 時，點沿 Plane 的正法線方向。適合產生球面上的定位點與方向採樣。

## 輸入限制

Radius 必須為非負數，兩個角度必須有限。Radius 為 0 時輸出 Plane 原點。

## 相關 Node

[Point Oriented](point-oriented.md)、[Point Cylindrical](point-cylindrical.md)、[Radial Grid](../vector/radial-grid.md)。
