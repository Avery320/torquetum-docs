---
title: "Stretch"
description: "依直線軸的有限區間將幾何拉伸至指定的新長度。"
groupId: transform
group: Transform
groupOrder: 55
category: "Morph"
order: 250
inputs:
  - name: "Geometry"
    type: "Geometry"
    description: "參與運算的幾何。"
  - name: "Axis"
    type: "Curve"
    description: "參考軸。"
  - name: "New Length"
    type: "Number"
    description: "New Length 的數值，使用 Project 長度單位。"
    defaultValue: "2"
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

Axis 定義原始軸向範圍，New Length 為調整後的長度。Rigid 開啟時按物件位置套用保持其自身形狀的變換，關閉時對幾何位置進行拉伸。

## 輸入限制

Axis 須為有效直線段，新長度須為正數。
