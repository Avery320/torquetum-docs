---
title: "Voronoi Perforate"
description: "以縮小的 Voronoi 分區建立帶有孔洞的平面曲面。"
groupId: vector
group: Vector
groupOrder: 50
category: "Grid"
order: 270
inputs:
  - name: "Region"
    type: "Curve, Surface or single-face BRep"
    description: "選用的平面區域，省略時由種子點推導。"
  - name: "Seeds"
    type: "Point List"
    description: "Voronoi 分區的種子點。"
  - name: "Scale"
    type: "Number"
    description: "當 Inset = 0 時使用的孔洞縮放比例。"
    defaultValue: "0.8"
  - name: "Inset (0 = Scale)"
    type: "Number"
    description: "大於 0 時使用等距內縮建立孔洞，取代 Scale。"
    defaultValue: "0"
  - name: "Corner Radius"
    type: "Number"
    description: "孔洞轉角的圓角半徑，0 表示尖角。"
    defaultValue: "0"
  - name: "Margin"
    type: "Number"
    description: "孔洞與區域外邊界之間保留的邊距。"
    defaultValue: "0"
outputs:
  - name: "Surface"
    type: "Surface"
    description: "依原生幾何運算建立的穿孔平面 Surface。"
---

## 使用方式

在 Region 中配置 Seeds，利用 Scale 控制孔洞大小，或設定 Inset 形成固定內縮距離。Corner Radius 可調整孔洞轉角，Margin 用於保留外側材料。過小的分區或不具有效孔洞空間的位置可能被略過。

## 輸入限制

平面區域須有效，Scale 介於 0.001 至 0.999，Inset、Corner Radius、Margin 皆不小於 0。

## 相關 Node

[Voronoi 2D](voronoi-2d.md)、[Populate 2D](populate-2d.md)、[Voronoi Structure](voronoi-structure.md)。
