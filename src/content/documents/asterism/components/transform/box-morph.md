---
title: "Box Morph"
description: "將幾何從參考 Box 的局部座標映射至 Twisted Box。"
groupId: transform
group: Transform
groupOrder: 55
category: "Morph"
order: 240
inputs:
  - name: "Geometry"
    type: "Geometry"
    description: "參與運算的幾何。"
  - name: "Reference Box"
    type: "BRep"
    description: "Reference Box 的BRep。"
  - name: "Twisted Box"
    type: "Twisted Box"
    description: "Twisted Box 的資料。"
outputs:
  - name: "Geometry"
    type: "Geometry"
    description: "參與運算的幾何。"
---

## 使用方式

以原生 Reference Box 定義來源範圍，接入 Twisted Box、Surface Box 或 Blend Box 產生的目標控制籠。依相對三軸位置變形 Geometry 可重複應用至不同設計區段。

## 輸入限制

Reference Box 須有有效三軸範圍，目標映射須有效；非線性變形需要有界幾何。
