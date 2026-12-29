---
title: "Geodesic"
description: "建立曲面上連接兩點的局部測地線。"
groupId: curve
group: Curve
groupOrder: 46
category: "Create"
order: 130
inputs:
  - name: "Surface"
    type: "Surface or BRep"
    description: "曲面。"
  - name: "Start"
    type: "Point"
    description: "起始位置或數值。"
  - name: "End"
    type: "Point"
    description: "結束位置或數值。"
outputs:
  - name: "Curve"
    type: "Curve"
    description: "求值後的曲線。"
---

## 使用方式

指定同一曲面的 Start 和 End，元件在支撐曲面上求連續的局部測地路徑。可用 Evaluate Curve 或 Length 檢查結果。

## 輸入限制

兩點須能在指定表面上建立有效路徑。裁切或曲面特異位置可能使求解失敗。
