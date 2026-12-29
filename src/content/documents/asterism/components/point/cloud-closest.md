---
title: "Point Cloud Closest Point"
description: "在點雲中找出距指定位置最近的點。"
groupId: point
group: Point
groupOrder: 40
category: "Extract"
order: 160
inputs:
  - name: "Point Cloud"
    type: "Point Cloud"
    description: "點及其索引對應屬性的點雲資料。"
  - name: "Point"
    type: "Point"
    description: "位置點。"
outputs:
  - name: "Point"
    type: "Point"
    description: "點雲中距參考位置最近的原始點。"
  - name: "Index"
    type: "Number"
    description: "該點在原點雲中的零起算索引。"
  - name: "Distance"
    type: "Number"
    description: "距離，使用 Project 長度單位。"
---

## 使用方式

接入 Point Cloud 和參考 Point，回傳最近的一個原始點、點索引與實際距離。利用 Index 可以從 Point Cloud Attributes 的屬性清單中取出對應色彩或法向量。

## 輸入限制

點雲需有可供查找的點。
