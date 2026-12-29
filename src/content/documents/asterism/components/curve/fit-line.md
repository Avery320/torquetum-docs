---
title: "Fit Line"
description: "依點集合的主要分布方向擬合有限直線。"
groupId: curve
group: Curve
groupOrder: 46
category: "Create"
order: 190
inputs:
  - name: "Points"
    type: "Point List"
    description: "依輸入次序排列的點。"
outputs:
  - name: "Line"
    type: "Curve"
    description: "Line 的曲線。"
---

## 使用方式

將多個量測點接入 Points，元件取得點集合的主要方向並依點在該方向的投影範圍建立 Line。適合用來估計點列的共同軸線。

## 輸入限制

點集合須具有效的空間分布。
