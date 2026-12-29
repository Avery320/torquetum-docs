---
title: "Blend Box"
description: "將兩個曲面的對應 UV 四角連接成八角控制籠。"
groupId: transform
group: Transform
groupOrder: 55
category: "Morph"
order: 230
inputs:
  - name: "Source Surface"
    type: "Surface"
    description: "Source Surface 的曲面。"
  - name: "Source Domain"
    type: "Domain²"
    description: "Source Domain 的二維區間。"
    defaultValue: "{\"u\": [0, 1], \"v\": [0, 1]}"
  - name: "Target Surface"
    type: "Surface"
    description: "Target Surface 的曲面。"
  - name: "Target Domain"
    type: "Domain²"
    description: "Target Domain 的二維區間。"
    defaultValue: "{\"u\": [0, 1], \"v\": [0, 1]}"
outputs:
  - name: "Twisted Box"
    type: "Twisted Box"
    description: "Twisted Box 的資料。"
---

## 使用方式

指定 Source/Target Surface 與各自的 Domain。第一組曲面四角為底層，第二組對應四角為頂層。將輸出的 Twisted Box 接至 Box Morph。

## 輸入限制

兩組 UV 矩形需可求值且對應方向須形成有效控制籠。
