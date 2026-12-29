---
title: "Curve Proximity"
description: "計算兩條有限曲線之間的最近點對及距離。"
groupId: curve
group: Curve
groupOrder: 46
category: "Get"
order: 620
inputs:
  - name: "Curve A"
    type: "Curve"
    description: "Curve A 的曲線。"
  - name: "Curve B"
    type: "Curve"
    description: "Curve B 的曲線。"
outputs:
  - name: "Point A"
    type: "Point"
    description: "Point A 的點。"
  - name: "Point B"
    type: "Point"
    description: "Point B 的點。"
  - name: "Distance"
    type: "Number"
    description: "距離，使用 Project 長度單位。"
---

## 使用方式

將 Curve A、B 接入；Point A 位於第一條曲線，Point B 位於第二條曲線。兩點的距離可搭配 Line 2Pt 顯示兩曲線之間的間隔。
