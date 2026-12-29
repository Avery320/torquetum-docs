---
title: "Angular Dimension"
description: "量測兩條由中心出發的方向之間的角度。"
groupId: display
group: Display
groupOrder: 70
category: "Dimensions"
order: 300
inputs:
  - name: "Center"
    type: "Point"
    description: "中心位置。"
  - name: "First point"
    type: "Point"
    description: "First point 的點。"
  - name: "Second point"
    type: "Point"
    description: "Second point 的點。"
  - name: "Plane"
    type: "Plane"
    description: "運算所使用的參考平面。"
  - name: "Dimension radius"
    type: "Number"
    description: "Dimension radius 的數值，使用 Project 長度單位，至少 0.0001。"
    defaultValue: "1"
  - name: "Reflex angle"
    type: "Boolean"
    description: "Reflex angle 的布林值。"
    defaultValue: "false"
  - name: "Text size"
    type: "Number"
    description: "文字顯示大小，使用 Project 長度單位，至少 0.0001。"
    defaultValue: "0.1"
  - name: "Override text"
    type: "Text"
    description: "Override text 的文字。"
    defaultValue: ""
outputs:
  - name: "Measurement"
    type: "Number"
    description: "量測角度，以度表示。"
---

## 使用方式

指定 Center、兩個方向點與參考 Plane，Dimension radius 控制尺寸弧的位置。需要大於 180 度的角時啟用 Reflex angle；Measurement 為度。

## 輸入限制

兩方向點與中心須能形成有效方向，尺寸半徑及文字大小須為正值。
