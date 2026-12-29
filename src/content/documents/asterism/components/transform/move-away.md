---
title: "Move Away From"
description: "依與參考幾何的最近點關係，將來源向外或向內移動。"
groupId: transform
group: Transform
groupOrder: 55
category: "Affine"
order: 150
inputs:
  - name: "Geometry"
    type: "Geometry"
    description: "參與運算的幾何。"
  - name: "Emitter"
    type: "Geometry"
    description: "Emitter 的幾何。"
  - name: "Distance"
    type: "Number"
    description: "距離，使用 Project 長度單位。"
    defaultValue: "1"
outputs:
  - name: "Geometry"
    type: "Geometry"
    description: "參與運算的幾何。"
  - name: "Transform"
    type: "Transform"
    description: "空間變換資料。"
---

## 使用方式

Geometry 為要移動的物件，Emitter 為距離參考幾何。Distance 正值使物件遠離參考，負值朝向參考位置移動，0 為原位置。

## 輸入限制

須可建立有效最近點及移動方向。
