---
title: "Surface Box"
description: "由曲面 UV 矩形及各角點法向建立變形籠。"
groupId: transform
group: Transform
groupOrder: 55
category: "Morph"
order: 220
inputs:
  - name: "Surface"
    type: "Surface"
    description: "曲面。"
  - name: "UV Domain"
    type: "Domain²"
    description: "UV Domain 的二維區間。"
    defaultValue: "{\"u\": [0, 1], \"v\": [0, 1]}"
  - name: "Height"
    type: "Number"
    description: "高度，使用 Project 長度單位。"
    defaultValue: "1"
outputs:
  - name: "Twisted Box"
    type: "Twisted Box"
    description: "Twisted Box 的資料。"
---

## 使用方式

選擇 Surface、UV Domain 及 Height；底層為 UV 矩形四角在曲面的位置，上層沿各自法向偏移。輸出 Twisted Box 可供 Box Morph 使用。

## 輸入限制

UV 區間及曲面四角需可求值，控制籠不能退化。
