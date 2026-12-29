---
title: "Make2D Perspective View"
description: "依圖面中心、水平軸與眼睛位置建立 Make2D 透視視圖。"
groupId: display
group: Display
groupOrder: 70
category: "Drawing"
order: 390
inputs:
  - name: "Image plane"
    type: "Plane"
    description: "Image plane 的平面。"
  - name: "Eye"
    type: "Point"
    description: "透視投影的觀看位置。"
outputs:
  - name: "View"
    type: "View"
    description: "透視投影的視圖定義。"
---

## 使用方式

Image plane 提供中心及水平參考，Eye 指定觀看位置。元件依中心至 Eye 的方向建立圖面法向量並計算投影距離，View 接至 Make2D。

## 輸入限制

Eye 與圖面中心不得重合，須能建立有效視圖座標系。
