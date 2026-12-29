---
title: "IsoVist / Ray"
description: "沿有限射線或平面放射方向取得最近障礙物及可視範圍。"
groupId: intersect
group: Intersect
groupOrder: 52
category: "Mathematical"
order: 190
inputs:
  - name: "Obstacles"
    type: "Geometry List"
    description: "Obstacles 的幾何清單。"
  - name: "Plane"
    type: "Plane"
    description: "運算所使用的參考平面。"
  - name: "Ray Count"
    type: "Number"
    description: "Ray Count 的數值，至少 1。"
    defaultValue: "32"
  - name: "Sight Radius"
    type: "Number"
    description: "Sight Radius 的數值，使用 Project 長度單位，至少 0。"
    defaultValue: "1"
  - name: "Single Ray Direction"
    type: "Vector"
    description: "Single Ray Direction 的向量。"
outputs:
  - name: "Sight Points"
    type: "Point List"
    description: "Sight Points 的點清單。"
  - name: "Distances"
    type: "Number List"
    description: "各對應項目的距離，使用 Project 長度單位。"
  - name: "Obstacle Indices"
    type: "Number List"
    description: "Obstacle Indices 的數值清單。"
  - name: "Curve"
    type: "Curve"
    description: "求值後的曲線。"
---

## 使用方式

Plane 原點為視點，Ray Count 設定平面放射射線數，Sight Radius 限定範圍。可提供 Single Ray Direction 改為單一射線。無命中時 Sight Point 位於視距端點，Obstacle Index 為 -1；連接各取樣位置可呈現可視輪廓。

## 輸入限制

Sight Radius 為正數，射線方向非零，Ray Count 至多 65,536。
