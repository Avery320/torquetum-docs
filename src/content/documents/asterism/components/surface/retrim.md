---
title: "Retrim"
description: "將原有空間裁切曲線重新投影到另一曲面。"
groupId: surface
group: Surface
groupOrder: 48
category: "Operations"
order: 450
inputs:
  - name: "Source"
    type: "Surface"
    description: "來源資料。"
  - name: "Target"
    type: "Surface"
    description: "目標資料。"
outputs:
  - name: "Surface"
    type: "Surface"
    description: "求值後的曲面。"
---

## 使用方式

連接 Source 與 Target，取出來源的三維裁切輪廓並重新建立在目標曲面上的裁切。適用於改變曲面幾何後仍希望保留空間輪廓的情況。

## 輸入限制

空間裁切環須可以投影並建立有效目標曲面邊界。
