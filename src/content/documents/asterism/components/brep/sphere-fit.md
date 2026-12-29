---
title: "Sphere Fit"
description: "依空間取樣點擬合球面。"
groupId: brep
group: BRep
groupOrder: 49
category: "Create"
order: 60
inputs:
  - name: "Points"
    type: "Point List"
    description: "依輸入次序排列的點。"
outputs:
  - name: "Center"
    type: "Point"
    description: "中心位置。"
  - name: "Radius"
    type: "Number"
    description: "半徑，使用 Project 長度單位。"
  - name: "Sphere"
    type: "Surface"
    description: "Sphere 的曲面。"
---

## 使用方式

接入球面上的多個取樣點。元件估計球心與半徑並建立對應精確球面。適用於將量測點資料轉成球形參考幾何。

## 輸入限制

點集合須足以確定球心及半徑，退化平面點集不適用。
