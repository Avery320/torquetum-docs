---
title: "Sort Along Curve"
description: "依各點在導引曲線上的最近參數排序。"
groupId: point
group: Point
groupOrder: 40
category: "Extract"
order: 200
inputs:
  - name: "Points"
    type: "Point List"
    description: "依輸入次序排列的點。"
  - name: "Guide Curve"
    type: "Curve"
    description: "作為方向或位置基準的曲線。"
outputs:
  - name: "Points"
    type: "Point List"
    description: "依最近曲線參數排序的原始點清單。"
  - name: "Source Indices"
    type: "Number List"
    description: "排序後各點在輸入清單中的索引。"
---

## 使用方式

接入 Points 與 Guide Curve。元件對每個點求曲線最近位置，再依曲線參數遞增排列原始點。輸出原始索引可用來同步調整其他與點對應的屬性。
