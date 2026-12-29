---
title: "InEllipse"
description: "依三角形三個角點建立與三邊中點相切的內接橢圓。"
groupId: curve
group: Curve
groupOrder: 46
category: "Create"
order: 210
inputs:
  - name: "Corner A"
    type: "Point"
    description: "Corner A 的點。"
  - name: "Corner B"
    type: "Point"
    description: "Corner B 的點。"
  - name: "Corner C"
    type: "Point"
    description: "Corner C 的點。"
outputs:
  - name: "Ellipse"
    type: "Curve"
    description: "Ellipse 的曲線。"
  - name: "Plane"
    type: "Plane"
    description: "運算所使用的參考平面。"
---

## 使用方式

依序輸入三角形 Corner A、B、C。元件建立 Steiner 內接橢圓，並輸出橢圓的參考平面。

## 輸入限制

三角形的三個角點必須不共線。
