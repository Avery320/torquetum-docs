---
title: "Box Array"
description: "沿指定 Plane 的 X、Y、Z 軸建立矩形或立體幾何陣列。"
groupId: transform
group: Transform
groupOrder: 55
category: "Array"
order: 100
inputs:
  - name: "Geometry"
    type: "Geometry"
    description: "要排列的來源 Geometry。"
  - name: "Plane"
    type: "Plane"
    description: "指定三個平移方向。預設為世界 XYZ 軸，Plane 原點不作為額外位移。"
  - name: "X Count"
    type: "Number"
    description: "X 軸方向的總數，包含起始位置。"
    defaultValue: "3"
  - name: "X Spacing"
    type: "Number"
    description: "X 軸每一步的有號間距。"
    defaultValue: "1"
  - name: "Y Count"
    type: "Number"
    description: "Y 軸方向的總數，包含起始位置。"
    defaultValue: "3"
  - name: "Y Spacing"
    type: "Number"
    description: "Y 軸每一步的有號間距。"
    defaultValue: "1"
  - name: "Z Count"
    type: "Number"
    description: "Z 軸方向的總數，包含起始位置。"
    defaultValue: "1"
  - name: "Z Spacing"
    type: "Number"
    description: "Z 軸每一步的有號間距。"
    defaultValue: "1"
outputs:
  - name: "Geometry"
    type: "Geometry List"
    description: "依陣列順序排列的幾何清單，包含來源位置的副本。"
  - name: "Transforms"
    type: "Transform List"
    description: "與每個幾何一一對應的平移 Transform。"
---

## 使用方式

將物件接入 Geometry，X Count = 3、Y Count = 2、Z Count = 1 即可建立 6 個平面陣列項目。增加 Z Count 形成三維排列。各間距可為負值以反向排列。

## 輸入限制

各 Count 必須為正整數，總數 X Count × Y Count × Z Count 最多 65,536。間距須為有限值。結果沿 Plane 軸平移，物件的來源姿態保留。

## 相關 Node

[Linear Array](linear-array.md)、[Polar Array](polar-array.md)、[Curve Array](curve-array.md)。
