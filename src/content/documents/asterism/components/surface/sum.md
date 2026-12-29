---
title: "Sum Surface"
description: "將一條曲線沿另一條曲線作平移式掃掠，建立兩曲線相加的精確曲面。"
groupId: surface
group: Surface
groupOrder: 48
category: "Create"
order: 230
inputs:
  - name: "Curve A"
    type: "Curve"
    description: "Curve A 的曲線。"
  - name: "Curve B"
    type: "Curve"
    description: "Curve B 的曲線。"
outputs:
  - name: "Surface"
    type: "Surface"
    description: "求值後的曲面。"
---

## 使用方式

接入 Curve A、B。曲面由第一條曲線形狀與第二條曲線的位移共同生成，可用於建立平移曲面及後續 UV 操作。
