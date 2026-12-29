---
title: "Deconstruct Rectangle"
description: "讀取矩形的平面及局部 X、Y 區間。"
groupId: curve
group: Curve
groupOrder: 46
category: "Get"
order: 450
inputs:
  - name: "Curve"
    type: "Curve"
    description: "曲線。"
outputs:
  - name: "Plane"
    type: "Plane"
    description: "運算所使用的參考平面。"
  - name: "X Size"
    type: "Interval"
    description: "X Size 的數值區間，使用 Project 長度單位。"
  - name: "Y Size"
    type: "Interval"
    description: "Y Size 的數值區間，使用 Project 長度單位。"
---

## 使用方式

接入矩形曲線，輸出 Plane 與 X Size、Y Size 區間。這些區間可接至後續平面建構或用於量測矩形尺寸。

## 輸入限制

來源須為無圓角的矩形或有效封閉四邊矩形。
