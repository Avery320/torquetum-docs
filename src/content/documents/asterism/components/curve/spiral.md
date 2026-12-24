---
title: "Spiral"
description: "在指定 Plane 上建立半徑依圈數均勻變化的平面螺旋線。"
groupId: curve
group: Curve
groupOrder: 46
category: "Create"
order: 150
inputs:
  - name: "Plane"
    type: "Plane"
    description: "螺旋中心與平面方向，未連線時使用 World XY Plane。"
  - name: "Start Radius"
    type: "Number"
    description: "起始半徑，可以是 0。"
    defaultValue: "0.5"
  - name: "End Radius"
    type: "Number"
    description: "終止半徑，必須為正。"
    defaultValue: "5"
  - name: "Turns"
    type: "Number"
    description: "旋轉圈數。"
    defaultValue: "5"
  - name: "Clockwise"
    type: "Boolean"
    description: "切換螺旋在平面內的旋向。"
    defaultValue: "false"
  - name: "Tolerance"
    type: "Number"
    description: "曲線擬合的允許誤差，使用 Project 長度單位。"
    defaultValue: "1e-07"
outputs:
  - name: "Curve"
    type: "Curve"
    description: "位於指定 Plane 的 Spiral Curve。"
---

## 使用方式

Start Radius = 0、End Radius = 5、Turns = 3，會得到由中心向外均勻擴張半徑的平面路徑。也可輸入較大的起始半徑與較小的終止半徑，形成向內的螺旋。

## 輸入限制

Start Radius 不可為負。End Radius、Turns、Tolerance 必須大於 0。

## 相關 Node

[Helix](helix.md)、[Arc Angles](arc-angles.md)、[Divide Distance](divide-distance.md)。
