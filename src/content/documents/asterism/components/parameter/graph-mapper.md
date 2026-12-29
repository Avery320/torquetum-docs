---
title: "Graph Mapper"
description: "透過可拖曳的中間控制點建立兩段式數值映射。"
groupId: parameter
group: Parameter
groupOrder: 30
category: "Util"
order: 180
inputs:
  - name: "Value"
    type: "Number"
    description: "資料值。"
    defaultValue: "0.5"
  - name: "Input domain"
    type: "Interval"
    description: "Input domain 的數值區間。"
  - name: "Output domain"
    type: "Interval"
    description: "Output domain 的數值區間。"
outputs:
  - name: "Result"
    type: "Number"
    description: "運算結果。"
controls:
  - name: "Midpoint"
    type: "Graph Pad"
    description: "正規化圖形中的中間控制點。"
    defaultValue: "[0.5, 0.5]"
---

## 使用方式

指定 Input domain 和 Output domain，未提供時均為 [0,1]。拖曳 Midpoint 調整映射折點，輸入值超出 Input domain 時限制於端點；兩端仍分別對應輸出區間端點。

## 輸入限制

Input domain 的端點不可相同。
