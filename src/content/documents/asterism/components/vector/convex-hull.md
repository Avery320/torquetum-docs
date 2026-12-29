---
title: "Convex Hull"
description: "取得點集合在平面投影中的凸包外輪廓及原始頂點索引。"
groupId: vector
group: Vector
groupOrder: 50
category: "Grid"
order: 410
inputs:
  - name: "Points"
    type: "Point List"
    description: "依輸入次序排列的點。"
  - name: "Plane"
    type: "Plane"
    description: "運算所使用的參考平面。"
outputs:
  - name: "Curve"
    type: "Curve"
    description: "求值後的曲線。"
  - name: "Point Indices"
    type: "Number List"
    description: "Point Indices 的數值清單。"
---

## 使用方式

將 Points 接入，可指定 Plane 作為投影基準。元件查找凸包邊界並回傳封閉 Curve，Point Indices 對應凸包頂點在原點列中的索引。

## 輸入限制

投影後的點需形成有效二維凸包。
