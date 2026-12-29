---
title: "Plane Region"
description: "由多個邊界平面求出含基準平面原點的有限平面區域。"
groupId: intersect
group: Intersect
groupOrder: 52
category: "Mathematical"
order: 60
inputs:
  - name: "Plane"
    type: "Plane"
    description: "運算所使用的參考平面。"
  - name: "Boundary Planes"
    type: "Plane List"
    description: "Boundary Planes 的平面清單。"
outputs:
  - name: "Curve"
    type: "Curve"
    description: "求值後的曲線。"
---

## 使用方式

Plane 為計算工作平面，Boundary Planes 與其相交形成限制線。元件選取包圍基準原點的區域，回傳封閉 Curve，適合建立由工作站限制面所形成的截面範圍。

## 輸入限制

邊界需能在工作平面上圍成有效有限區域。
