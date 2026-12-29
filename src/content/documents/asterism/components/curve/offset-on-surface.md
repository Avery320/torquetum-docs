---
title: "Offset On Surface"
description: "依曲面上的有符號距離偏移曲線，保留有效裁切區段。"
groupId: curve
group: Curve
groupOrder: 46
category: "Create"
order: 120
inputs:
  - name: "Curve"
    type: "Curve"
    description: "曲線。"
  - name: "Surface"
    type: "Surface or BRep"
    description: "曲面。"
  - name: "Surface Distance"
    type: "Number"
    description: "沿曲面的有符號偏移距離，採 Project 長度單位。"
    defaultValue: "0.1"
outputs:
  - name: "Curves"
    type: "Curve List"
    description: "曲線清單。"
---

## 使用方式

將曲面上的 Curve 與其支撐 Surface 接入。Surface Distance 控制沿曲面橫向的偏移，偏移結果遇到裁切邊界時會分段。適合在非平面曲面上建立平行路徑。
