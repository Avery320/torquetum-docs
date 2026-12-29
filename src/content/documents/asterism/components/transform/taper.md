---
title: "Taper"
description: "沿直線軸逐步調整幾何截面的徑向比例，形成錐度。"
groupId: transform
group: Transform
groupOrder: 55
category: "Morph"
order: 260
inputs:
  - name: "Geometry"
    type: "Geometry"
    description: "參與運算的幾何。"
  - name: "Axis"
    type: "Curve"
    description: "參考軸。"
  - name: "Start Radius"
    type: "Number"
    description: "Start Radius 的數值，使用 Project 長度單位。"
    defaultValue: "1"
  - name: "End Radius"
    type: "Number"
    description: "End Radius 的數值，使用 Project 長度單位。"
    defaultValue: "0.5"
  - name: "Flat"
    type: "Boolean"
    description: "Flat 的布林值。"
    defaultValue: "false"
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

Axis 定義變形區間，Start Radius 與 End Radius 控制兩端尺寸比。Flat 只作用於指定局部橫向分量，Infinite 允許作用範圍延伸，Rigid 用於保持物件自身形狀。

## 輸入限制

軸須為有效直線，半徑設定須能建立有效變形比例。
