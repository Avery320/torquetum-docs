---
title: "Flow"
description: "以兩條導引曲線上的弧長位置對應傳遞幾何。"
groupId: transform
group: Transform
groupOrder: 55
category: "Morph"
order: 290
inputs:
  - name: "Geometry"
    type: "Geometry"
    description: "參與運算的幾何。"
  - name: "Source Rail"
    type: "Curve"
    description: "Source Rail 的曲線。"
  - name: "Target Rail"
    type: "Curve"
    description: "Target Rail 的曲線。"
  - name: "Reverse Source"
    type: "Boolean"
    description: "Reverse Source 的布林值。"
    defaultValue: "false"
  - name: "Reverse Target"
    type: "Boolean"
    description: "Reverse Target 的布林值。"
    defaultValue: "false"
  - name: "Stretch"
    type: "Boolean"
    description: "Stretch 的布林值。"
    defaultValue: "true"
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

接入 Geometry、Source Rail 與 Target Rail，可分別反轉來源或目標方向。Stretch 開啟時按相對弧長對應不同總長度的曲線，Rigid 開啟時保持物件自身形狀。此元件是 Geometry Morph，與 Asterism Action Flow 使用不同的端口。

## 輸入限制

兩條導引曲線需具有有效非零弧長及可求值方向。
