---
title: "Pull Point"
description: "找出候選幾何集合中距指定點最近的位置及來源索引。"
groupId: point
group: Point
groupOrder: 40
category: "Extract"
order: 130
inputs:
  - name: "Point"
    type: "Point"
    description: "要查找最近幾何位置的參考點。"
  - name: "Geometry"
    type: "Geometry List"
    description: "候選幾何清單。"
outputs:
  - name: "Point"
    type: "Point"
    description: "候選幾何上的最近位置。"
  - name: "Index"
    type: "Number"
    description: "最近幾何在輸入清單中的索引。"
  - name: "Distance"
    type: "Number"
    description: "距離，使用 Project 長度單位。"
---

## 使用方式

將 Point 與候選 Geometry 清單接入，元件比較各幾何上的最近位置並回傳距離最短的結果。適用於將取樣點吸附至曲線、曲面或其他幾何，毋須提供投影方向。找不到有效候選時，Index 為 -1，Point 和 Distance 為空。
