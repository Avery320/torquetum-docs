---
title: "Surface Closest Point"
description: "查詢裁切曲面上距離指定點最近的位置、UV 和距離。"
groupId: surface
group: Surface
groupOrder: 48
category: "Analysis"
order: 350
inputs:
  - name: "Point"
    type: "Point"
    description: "要查詢的空間點。"
    defaultValue: "(0, 0, 0)"
  - name: "Surface"
    type: "Surface"
    description: "接入 Surface 或單面 BRep。多面結果可先用 Deconstruct BRep 選出所需的面。"
outputs:
  - name: "Point"
    type: "Point"
    description: "裁切曲面上的最近點。"
  - name: "UV"
    type: "UV"
    description: "最近點的正規化 [U, V]，可接到 Evaluate Surface。"
  - name: "Distance"
    type: "Number"
    description: "輸入點和最近點之間的直線距離。"
---

## 使用方式

孔洞或外框以外的投影會依實際裁切邊界搜尋最近點。將同一張曲面和 UV 接到 [Evaluate Surface](evaluate-surface.md)，即可查詢該位置的法線與局部座標平面。
