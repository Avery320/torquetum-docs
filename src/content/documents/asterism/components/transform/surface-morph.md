---
title: "Surface Morph"
description: "將參考 Box 的三軸局部位置映射至曲面 UV 及法向高度。"
groupId: transform
group: Transform
groupOrder: 55
category: "Morph"
order: 350
inputs:
  - name: "Geometry"
    type: "Geometry"
    description: "參與運算的幾何。"
  - name: "Reference Box"
    type: "BRep"
    description: "Reference Box 的BRep。"
  - name: "Surface"
    type: "Surface"
    description: "曲面。"
  - name: "U Domain"
    type: "Interval"
    description: "U Domain 的數值區間。"
    defaultValue: "[0, 1]"
  - name: "V Domain"
    type: "Interval"
    description: "V Domain 的數值區間。"
    defaultValue: "[0, 1]"
  - name: "Height Domain (m)"
    type: "Interval"
    description: "Height Domain (m) 的數值區間。"
    defaultValue: "[0, 1]"
outputs:
  - name: "Geometry"
    type: "Geometry"
    description: "參與運算的幾何。"
---

## 使用方式

接入 Geometry、Reference Box 和目標 Surface。U/V Domain 設定目標參數區間，Height Domain 設定沿曲面法向的高度範圍。此 Height Domain 採 m，與來源 Box 正規化 Z 座標對應。

## 輸入限制

參考 Box 三軸須有效，目標 UV 區間必須可求值。
