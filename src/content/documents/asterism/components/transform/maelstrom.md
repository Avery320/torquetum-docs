---
title: "Maelstrom"
description: "在指定平面兩個半徑之間以平滑衰減旋轉幾何，建立渦旋變形。"
groupId: transform
group: Transform
groupOrder: 55
category: "Morph"
order: 280
inputs:
  - name: "Geometry"
    type: "Geometry"
    description: "參與運算的幾何。"
  - name: "Plane"
    type: "Plane"
    description: "運算所使用的參考平面。"
  - name: "Inner Radius"
    type: "Number"
    description: "Inner Radius 的數值，使用 Project 長度單位。"
    defaultValue: "0"
  - name: "Outer Radius"
    type: "Number"
    description: "Outer Radius 的數值，使用 Project 長度單位。"
    defaultValue: "1"
  - name: "Angle (°)"
    type: "Number"
    description: "以度表示的角度。"
    defaultValue: "90"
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

Plane 定義旋轉中心與軸，Inner Radius 內使用完整轉角，至 Outer Radius 漸減至零。可調整 Angle 與 Rigid 觀察局部或整體的旋轉變化。

## 輸入限制

須符合 0 ≤ Inner Radius < Outer Radius。
