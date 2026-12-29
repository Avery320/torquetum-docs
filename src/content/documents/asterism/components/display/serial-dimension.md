---
title: "Serial Dimension"
description: "沿指定平面方向建立相鄰點的連續尺寸標註。"
groupId: display
group: Display
groupOrder: 70
category: "Dimensions"
order: 370
inputs:
  - name: "Plane"
    type: "Plane"
    description: "運算所使用的參考平面。"
  - name: "Points"
    type: "Point List"
    description: "依輸入次序排列的點。"
  - name: "Offset"
    type: "Number"
    description: "有符號偏移量，使用 Project 長度單位。"
    defaultValue: "0.2"
  - name: "Text size"
    type: "Number"
    description: "文字顯示大小，使用 Project 長度單位，至少 0.0001。"
    defaultValue: "0.1"
  - name: "Override text"
    type: "Text"
    description: "Override text 的文字。"
    defaultValue: ""
outputs:
  - name: "Measurements"
    type: "Number List"
    description: "依相鄰點次序排列的投影長度。"
---

## 使用方式

依順序接入 Points，再設定 Plane、Offset 及 Text size。每兩個相鄰點沿 Plane X 軸量測，依順序輸出所有分段 Measurement，適合連續間距標註。

## 輸入限制

需有足夠點建立相鄰區段。
