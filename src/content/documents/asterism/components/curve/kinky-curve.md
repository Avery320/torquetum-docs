---
title: "Kinky Curve"
description: "依轉折角將點列分段插值，保留明顯的尖角。"
groupId: curve
group: Curve
groupOrder: 46
category: "Create"
order: 90
inputs:
  - name: "Points"
    type: "Point List"
    description: "依輸入次序排列的點。"
  - name: "Degree"
    type: "Number"
    description: "曲線或曲面的次數，範圍 1 至 25。"
    defaultValue: "3"
  - name: "Kink Angle (radians)"
    type: "Number"
    description: "保留尖角的轉角閾值，使用弧度。"
    defaultValue: "0.7853981633974483"
outputs:
  - name: "Curve"
    type: "Curve"
    description: "求值後的曲線。"
  - name: "Length"
    type: "Number"
    description: "長度，使用 Project 長度單位。"
  - name: "Domain"
    type: "Interval"
    description: "參數區間。"
---

## 使用方式

按路徑順序輸入 Points。相鄰線段的轉角超過 Kink Angle 時在該點分段，段內建立平滑插值曲線並將各段接合。輸出總長度及參數域。

## 輸入限制

至少兩點，相鄰點須相異。Kink Angle 使用弧度，範圍為 0 至 π。
