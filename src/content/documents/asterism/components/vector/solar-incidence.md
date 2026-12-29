---
title: "Solar Incidence"
description: "由地理位置與帶時區的日期時間計算太陽方向及仰角、方位角。"
groupId: vector
group: Vector
groupOrder: 50
category: "Field"
order: 250
inputs:
  - name: "Plane"
    type: "Plane"
    description: "運算所使用的參考平面。"
  - name: "Latitude (°)"
    type: "Number"
    description: "Latitude (°) 的數值，範圍 -90 至 90。"
    defaultValue: "0"
  - name: "Longitude (°)"
    type: "Number"
    description: "Longitude (°) 的數值，範圍 -180 至 180。"
    defaultValue: "0"
  - name: "Time (ISO 8601 with zone)"
    type: "Text"
    description: "Time (ISO 8601 with zone) 的文字。"
    defaultValue: "2000-01-01T12:00:00Z"
outputs:
  - name: "Direction to Sun"
    type: "Vector"
    description: "Direction to Sun 的向量。"
  - name: "Elevation (°)"
    type: "Number"
    description: "Elevation (°) 的數值。"
  - name: "Azimuth (°)"
    type: "Number"
    description: "Azimuth (°) 的數值。"
  - name: "Above Horizon"
    type: "Boolean"
    description: "Above Horizon 的布林值。"
  - name: "Sky Color"
    type: "Color"
    description: "Sky Color 的色彩。"
---

## 使用方式

Latitude、Longitude 以度表示經緯度，Time 使用含時區的 ISO 8601，例如 2026-06-21T12:00:00+08:00。Plane 定義局部座標朝向，Direction to Sun 回傳該參考系的日向量，Above Horizon 表示太陽是否在地平線上。可用於光照方向及幾何分析。

## 輸入限制

緯度 -90 至 90、經度 -180 至 180，時間需含有效時區。
