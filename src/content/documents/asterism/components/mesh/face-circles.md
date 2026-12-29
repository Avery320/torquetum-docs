---
title: "Face Circles"
description: "量測三角形面的外接圓及高度與最長邊的比例。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Get"
order: 210
inputs:
  - name: "Mesh"
    type: "Mesh"
    description: "離散網格。"
outputs:
  - name: "Circumcircles"
    type: "Curve List"
    description: "Circumcircles 的曲線清單。"
  - name: "Altitude / Longest Edge"
    type: "Number List"
    description: "高度除以最長邊的無單位比例。"
---

## 使用方式

將三角網格接入，Circumcircles 顯示各有效三角面的外接圓；Altitude / Longest Edge 可用來比較三角面形狀品質。

## 輸入限制

跳過邏輯四邊面與退化三角面。輸出順序對應有效三角面。
