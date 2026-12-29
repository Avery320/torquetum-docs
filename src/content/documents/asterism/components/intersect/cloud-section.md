---
title: "Point Cloud Section / Contour"
description: "由平面附近的點雲樣本重建單一截面或多個等距輪廓。"
groupId: intersect
group: Intersect
groupOrder: 52
category: "Shape"
order: 240
inputs:
  - name: "Points"
    type: "Point List"
    description: "依輸入次序排列的點。"
  - name: "Plane"
    type: "Plane"
    description: "運算所使用的參考平面。"
  - name: "Slab Half Width"
    type: "Number"
    description: "Slab Half Width 的數值，使用 Project 長度單位，至少 0。"
    defaultValue: "0.01"
  - name: "Sampling Radius"
    type: "Number"
    description: "Sampling Radius 的數值，使用 Project 長度單位，至少 0。"
    defaultValue: "0.05"
  - name: "Contour Spacing"
    type: "Number"
    description: "Contour Spacing 的數值，使用 Project 長度單位。"
  - name: "Offset Range"
    type: "Interval"
    description: "Offset Range 的數值區間，使用 Project 長度單位。"
  - name: "Point Cloud"
    type: "Point Cloud"
    description: "點及其索引對應屬性的點雲資料。"
outputs:
  - name: "Contours"
    type: "Curve Tree"
    description: "Contours 的曲線，保留 Data Tree 分支。"
  - name: "Sample Indices"
    type: "Number Tree"
    description: "Sample Indices 的數值，保留 Data Tree 分支。"
  - name: "Planes"
    type: "Plane List"
    description: "各參考平面的序列。"
---

## 使用方式

可接 Points 或 Point Cloud，Plane 定義基準截面；Slab Half Width 取出平面兩側指定厚度內的樣本，Sampling Radius 設定重建輪廓的鄰近範圍。接入 Contour Spacing 時沿法向在 Offset Range 內重複取截面，否則只求基準截面。輸出輪廓、樣本索引及平面。

## 輸入限制

Sampling Radius 與有效切片間距須為正數，Slab Half Width 為非負值。樣本須足以支持輪廓重建。
