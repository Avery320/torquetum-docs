---
title: "Deconstruct Arc"
description: "取得原生圓弧的平面、半徑與角度區間。"
groupId: curve
group: Curve
groupOrder: 46
category: "Get"
order: 440
inputs:
  - name: "Curve"
    type: "Curve"
    description: "曲線。"
outputs:
  - name: "Plane"
    type: "Plane"
    description: "運算所使用的參考平面。"
  - name: "Radius"
    type: "Number"
    description: "半徑，使用 Project 長度單位。"
  - name: "Angle Domain (rad)"
    type: "Interval"
    description: "Angle Domain (rad) 的數值區間。"
---

## 使用方式

將 Circle 或圓弧接入。Plane 與 Radius 可重建其圓形基礎，Angle Domain 以弧度表示圓弧的起止角；完整圓為 [0, 2π]。

## 輸入限制

Curve 須具有可辨識的圓形或圓弧幾何。
