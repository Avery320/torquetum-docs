---
title: "Tangent Arcs"
description: "在兩個圓之間建立指定半徑的外切連接圓弧。"
groupId: curve
group: Curve
groupOrder: 46
category: "Create"
order: 280
inputs:
  - name: "Circle A"
    type: "Curve"
    description: "Circle A 的曲線。"
  - name: "Circle B"
    type: "Curve"
    description: "Circle B 的曲線。"
  - name: "Radius"
    type: "Number"
    description: "半徑，使用 Project 長度單位，至少 0。"
    defaultValue: "1"
outputs:
  - name: "Arcs"
    type: "Curve List"
    description: "Arcs 的曲線清單。"
---

## 使用方式

將 Circle A、B 與 Radius 接入，元件查找與兩個圓外切的有效圓弧解。可依預期連接側選擇輸出的 Arcs。

## 輸入限制

圓弧半徑須為正數且圓的相對位置需允許外切解。
