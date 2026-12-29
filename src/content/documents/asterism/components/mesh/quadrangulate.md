---
title: "Quadrangulate"
description: "依折角與對角線比例將相容三角面配對為邏輯四邊面。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Operations"
order: 360
inputs:
  - name: "Mesh"
    type: "Mesh"
    description: "離散網格。"
  - name: "Maximum Kink (°)"
    type: "Number"
    description: "Maximum Kink (°) 的數值，範圍 0 至 180。"
    defaultValue: "2"
  - name: "Minimum Diagonal Ratio"
    type: "Number"
    description: "Minimum Diagonal Ratio 的數值，範圍 0 至 1。"
    defaultValue: "0.875"
outputs:
  - name: "Mesh"
    type: "Mesh"
    description: "求值後的離散網格。"
  - name: "Triangles Paired"
    type: "Number"
    description: "Triangles Paired 的數值。"
---

## 使用方式

設定 Maximum Kink 和 Minimum Diagonal Ratio，元件尋找共邊且符合形狀條件的三角形配對。Mesh 仍保存底層三角資料，Triangles Paired 回報配對的三角面數。

## 輸入限制

折角範圍 0 至 180 度，對角線比例 0 至 1。
