---
title: "Make2D Workspace View"
description: "使用 Workspace 共用視角方向建立 Make2D 視圖。"
groupId: display
group: Display
groupOrder: 70
category: "Drawing"
order: 400
inputs:
  - name: "Workspace view"
    type: "Select"
    description: "Workspace view 的文字。"
    defaultValue: "top"
    options: "perspective / top / bottom / front / back / left / right / south-east / south-west / north-west / north-east。"
  - name: "View center"
    type: "Point"
    description: "投影視圖的中心。"
  - name: "Perspective eye distance"
    type: "Number"
    description: "透視視角的眼睛至中心距離。"
    defaultValue: "10"
  - name: "Clip planes"
    type: "Plane List"
    description: "保留各裁切平面負半空間的裁切條件。"
outputs:
  - name: "View"
    type: "View"
    description: "可與 Make2D 共用的選定視圖。"
---

## 使用方式

從 Workspace view 選擇 Top、Front、Right、Perspective 等預設方向，再設定 View center 與可選 Clip planes。Perspective 使用指定的眼睛距離。

## 輸入限制

此節點以輸入建立獨立的投影定義，使用共用視角方向，不會擷取當下 Workspace 的相機位置。
