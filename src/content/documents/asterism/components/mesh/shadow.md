---
title: "Mesh Shadow"
description: "按光線方向投影 Mesh，取得接收平面的陰影外輪廓與孔洞。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Cross Sections"
order: 160
inputs:
  - name: "Mesh"
    type: "Mesh"
    description: "離散網格。"
  - name: "Light Direction"
    type: "Vector"
    description: "光線行進方向，預設世界負 Z。"
    defaultValue: "[0, 0, -1]"
  - name: "Plane"
    type: "Plane"
    description: "運算所使用的參考平面。"
outputs:
  - name: "Shadow Outlines"
    type: "Curve List"
    description: "Shadow Outlines 的曲線清單。"
---

## 使用方式

連接 Mesh、Light Direction 和接收 Plane。元件沿光線方向投影各三角形，將投影區域合併並回傳邊界曲線。可搭配 Boundary Surface 或區域分析。

## 輸入限制

光線方向需有效且可以投影至指定平面。
