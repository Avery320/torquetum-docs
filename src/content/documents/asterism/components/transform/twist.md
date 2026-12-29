---
title: "Twist"
description: "沿直線軸逐漸旋轉各截面以扭轉幾何。"
groupId: transform
group: Transform
groupOrder: 55
category: "Morph"
order: 270
inputs:
  - name: "Geometry"
    type: "Geometry"
    description: "參與運算的幾何。"
  - name: "Axis"
    type: "Curve"
    description: "參考軸。"
  - name: "Angle (°)"
    type: "Number"
    description: "以度表示的角度。"
    defaultValue: "90"
  - name: "Infinite"
    type: "Boolean"
    description: "Infinite 的布林值。"
    defaultValue: "false"
  - name: "Rigid"
    type: "Boolean"
    description: "Rigid 的布林值。"
    defaultValue: "false"
outputs:
  - name: "Geometry"
    type: "Geometry"
    description: "參與運算的幾何。"
---

## 使用方式

Axis 定義起止區間與旋轉軸，Angle 為末端累積旋轉角（度）。Infinite 使旋轉量可沿軸向延伸；Rigid 依物件位置旋轉整個物件。

## 輸入限制

Axis 須為有效直線段。
