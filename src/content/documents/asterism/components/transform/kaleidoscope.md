---
title: "Kaleidoscope"
description: "以參考 Plane 的法向軸建立交替旋轉與鏡射的幾何陣列。"
groupId: transform
group: Transform
groupOrder: 55
category: "Array"
order: 180
inputs:
  - name: "Geometry"
    type: "Geometry"
    description: "參與運算的幾何。"
  - name: "Plane"
    type: "Plane"
    description: "運算所使用的參考平面。"
  - name: "Segments"
    type: "Number"
    description: "Segments 的數值，至少 1。"
    defaultValue: "6"
outputs:
  - name: "Geometry"
    type: "Geometry List"
    description: "參與運算的幾何清單。"
  - name: "Transforms"
    type: "Transform List"
    description: "空間變換清單。"
---

## 使用方式

Plane 定義陣列中心、軸與初始方向，Segments 控制重複區段數。回傳每個實例 Geometry 及其 Transform，可對其他幾何重用圖樣變換。
