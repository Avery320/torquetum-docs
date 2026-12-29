---
title: "Orient Direction"
description: "依兩個位置及其方向向量旋轉和平移幾何。"
groupId: transform
group: Transform
groupOrder: 55
category: "Affine"
order: 130
inputs:
  - name: "Geometry"
    type: "Geometry"
    description: "參與運算的幾何。"
  - name: "Start"
    type: "Point"
    description: "起始位置或數值。"
  - name: "Start Direction"
    type: "Vector"
    description: "Start Direction 的向量。"
  - name: "End"
    type: "Point"
    description: "結束位置或數值。"
  - name: "End Direction"
    type: "Vector"
    description: "End Direction 的向量。"
outputs:
  - name: "Geometry"
    type: "Geometry"
    description: "參與運算的幾何。"
  - name: "Transform"
    type: "Transform"
    description: "空間變換資料。"
---

## 使用方式

Start 與 Start Direction 定義來源位置方向，End 與 End Direction 定義目標位置方向。元件建立從來源到目標的剛體變換。

## 輸入限制

兩個方向向量均須非零。
