---
title: "BRep Closest Point"
description: "查詢 Surface 或 BRep 邊界上的最近點與該面法線。"
groupId: brep
group: BRep
groupOrder: 49
category: "Analysis"
order: 200
inputs:
  - name: "Point"
    type: "Point"
    description: "要查詢的空間點。"
    defaultValue: "(0, 0, 0)"
  - name: "Surface or BRep"
    type: "Surface or BRep"
    description: "要搜尋的 Surface 或 BRep。"
outputs:
  - name: "Point"
    type: "Point"
    description: "離輸入點最近的面上位置。"
  - name: "Normal"
    type: "Vector"
    description: "最近位置所屬面的單位法線，依 Face 朝向。"
  - name: "Distance"
    type: "Number"
    description: "輸入點和最近點之間的直線距離。"
---

## 使用方式

輸入點即使位於實體內部，也會回傳外殼上的最近點。最近點在共用邊或角點時，法線取自其中一張最近面。需要單張曲面的 UV 時，可用 [Surface Closest Point](../surface/surface-closest-point.md)。
