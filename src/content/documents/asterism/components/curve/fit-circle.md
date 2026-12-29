---
title: "Circle Fit"
description: "對取樣點擬合圓並量測最大空間偏差。"
groupId: curve
group: Curve
groupOrder: 46
category: "Create"
order: 200
inputs:
  - name: "Points"
    type: "Point List"
    description: "依輸入次序排列的點。"
outputs:
  - name: "Circle"
    type: "Curve"
    description: "Circle 的曲線。"
  - name: "Radius"
    type: "Number"
    description: "半徑，使用 Project 長度單位。"
  - name: "Maximum Deviation"
    type: "Number"
    description: "點集合與擬合圓的最大空間距離，採 Project 長度單位。"
---

## 使用方式

將同一圓形輪廓的多個點接入。結果包含擬合 Circle、Radius 和取樣點對擬合圓的 Maximum Deviation，用於評估量測輪廓與理想圓的差異。

## 輸入限制

至少需要可定義圓平面的非共線點。
