---
title: "Splop"
description: "依參考平面、曲面的 UV 錨點及方向將幾何放置到目標面。"
groupId: transform
group: Transform
groupOrder: 55
category: "Morph"
order: 330
inputs:
  - name: "Geometry"
    type: "Geometry"
    description: "參與運算的幾何。"
  - name: "Plane"
    type: "Plane"
    description: "運算所使用的參考平面。"
  - name: "Surface"
    type: "Surface"
    description: "曲面。"
  - name: "Anchor UV"
    type: "UV or Point"
    description: "Anchor UV 的UV 參數或點的 XY。"
    defaultValue: "[0.5, 0.5]"
  - name: "Angle (°)"
    type: "Number"
    description: "以度表示的角度。"
    defaultValue: "0"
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

Plane 定義來源坐標基準，Anchor UV 定位目標曲面局部平面，Angle 調整平面內方向。Rigid 啟用時執行平面對齊的剛體變換，關閉時映射至曲面形狀。

## 輸入限制

目標 UV 須可建立有效局部平面。
