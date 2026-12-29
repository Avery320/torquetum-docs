---
title: "Project Point"
description: "沿指定方向投影點，取得射線最先命中的幾何位置。"
groupId: point
group: Point
groupOrder: 40
category: "Extract"
order: 120
inputs:
  - name: "Point"
    type: "Point"
    description: "射線起點。"
  - name: "Geometry"
    type: "Geometry List"
    description: "射線投影的候選幾何清單。"
  - name: "Direction"
    type: "Vector"
    description: "射線前進的方向，預設沿世界 Z 軸向下。"
    defaultValue: "[0, 0, -1]"
outputs:
  - name: "Point"
    type: "Point"
    description: "最先命中的位置。"
  - name: "Index"
    type: "Number"
    description: "命中幾何在輸入清單中的零起算索引。"
  - name: "Distance"
    type: "Number"
    description: "距離，使用 Project 長度單位。"
---

## 使用方式

將欲投影的 Point、候選 Geometry 清單與 Direction 接入。元件以點為射線起點，依方向查找首個幾何命中，並回傳來源索引及點至命中位置的距離。可用 Index 取得對應的工件或曲面。

## 輸入限制

Direction 必須為非零向量。找不到命中時，Index 為 -1，Point 和 Distance 沒有有效結果。
