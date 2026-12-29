---
title: "Gradient"
description: "依數值域與可編輯的 RGBA 色標插值色彩。"
groupId: parameter
group: Parameter
groupOrder: 30
category: "Util"
order: 170
inputs:
  - name: "Value"
    type: "Number"
    description: "資料值。"
    defaultValue: "0.5"
  - name: "Domain"
    type: "Interval"
    description: "參數區間。"
outputs:
  - name: "Color"
    type: "Color"
    description: "色彩值。"
controls:
  - name: "Stops"
    type: "Color Stops"
    description: "由色標位置與 RGBA 色彩組成的可編輯清單。"
    defaultValue: "[[0,\"#000000ff\"],[1,\"#ffffffff\"]]"
---

## 使用方式

以 Domain 設定輸入範圍，在 Stops 控制項增減或調整色標。Value 會轉為正規化位置並在相鄰色標間插值，超出 Domain 時限制於端點範圍。

## 輸入限制

Domain 端點須不同，色標位置不能重複，至少有一個有效色標。
