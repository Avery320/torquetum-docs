---
title: "Legend"
description: "依輸入順序在矩形區域中顯示帶標籤的色票。"
groupId: display
group: Display
groupOrder: 70
category: "Graphs"
order: 460
inputs:
  - name: "Labels"
    type: "Value List"
    description: "依顯示順序排列的色票標籤。"
  - name: "Colors"
    type: "Value List"
    description: "一組共用或與標籤一一對應的色彩。"
  - name: "Rectangle"
    type: "Curve"
    description: "可選的圖例矩形邊界。"
---

## 使用方式

輸入 Labels 與 Colors，提供一個共用顏色或逐一對應的顏色。Colors 留空時使用預設圖表色盤。Rectangle 可設定圖例位置及尺寸，留空使用預設 World XY 單位矩形。
