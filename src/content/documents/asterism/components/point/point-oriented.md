---
title: "Point Oriented"
description: "依指定 Plane 的局部 X、Y、Z 座標建立 Point。"
groupId: point
group: Point
groupOrder: 40
category: "Create"
order: 20
inputs:
  - name: "Plane"
    type: "Plane"
    description: "座標基準，未連線時使用 World XY Plane。"
  - name: "X"
    type: "Number"
    description: "沿 Plane 局部 X 軸的有號距離。"
    defaultValue: "0"
  - name: "Y"
    type: "Number"
    description: "沿 Plane 局部 Y 軸的有號距離。"
    defaultValue: "0"
  - name: "Z"
    type: "Number"
    description: "沿 Plane 法線方向的有號距離。"
    defaultValue: "0"
outputs:
  - name: "Point"
    type: "Point"
    description: "換算至 Project 世界座標的點。"
---

## 使用方式

先接入 Construct Plane 或 Plane 3Pt 的輸出，再設定三個局部分量。例如以世界 XY Plane 輸入 X = 2、Y = 3、Z = 0，點位於 (2, 3, 0)。Plane 平移或旋轉後，點隨座標基準更新。

## 輸入限制

X、Y、Z 必須為有限數值，依 Project 長度單位輸入。

## 相關 Node

[Point XYZ](point-xyz.md)、[Construct Plane](../plane/construct-plane.md)、[Plane Coordinates](../plane/plane-coordinates.md)。
