---
title: "Mesh Sphere Ex"
description: "將六面細分方形網格投影至球面，產生四邊面型球網格。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Create"
order: 80
inputs:
  - name: "Plane"
    type: "Plane"
    description: "運算所使用的參考平面。"
  - name: "Radius"
    type: "Number"
    description: "半徑，使用 Project 長度單位，至少 0。"
    defaultValue: "1"
  - name: "Divisions per Side"
    type: "Number"
    description: "Divisions per Side 的數值，至少 1。"
    defaultValue: "4"
outputs:
  - name: "Mesh"
    type: "Mesh"
    description: "求值後的離散網格。"
---

## 使用方式

設定 Plane、Radius 和 Divisions per Side。六個方形網格的頂點被映射至同一球面；增加每側分段可得到更密集的四邊面，適合後續 SubD 或面拓撲操作。

## 輸入限制

Radius 為正數，Divisions per Side 為正整數。
