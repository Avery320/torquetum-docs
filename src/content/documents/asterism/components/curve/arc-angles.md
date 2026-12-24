---
title: "Arc Angles"
description: "依 Plane、半徑與兩個角度建立定位圓弧。"
groupId: curve
group: Curve
groupOrder: 46
category: "Create"
order: 130
inputs:
  - name: "Plane"
    type: "Plane"
    description: "圓心與圓弧座標方向，預設為 World XY Plane。"
  - name: "Radius"
    type: "Number"
    description: "圓弧半徑，使用 Project 長度單位。"
    defaultValue: "1"
  - name: "Start (°)"
    type: "Number"
    description: "相對 Plane 局部 X 軸的起始角度，單位為度。"
    defaultValue: "0"
  - name: "End (°)"
    type: "Number"
    description: "相對 Plane 局部 X 軸的終止角度，單位為度。"
    defaultValue: "90"
outputs:
  - name: "Curve"
    type: "Curve"
    description: "位於指定 Plane 上的圓弧。"
---

## 使用方式

例如半徑 2、Start = 0°、End = 90°，可建立四分之一圓弧。改變 Plane 即可將同一圓弧放在其他位置與方向。

## 輸入限制

Radius 必須為正值，角度需有限並構成有效的圓弧區間。

## 相關 Node

[Circle](circle.md)、[Arc 3Pt](arc-3pt.md)、[Arc Tangent](arc-tangent.md)。
