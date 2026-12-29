---
title: "Arc Dimension"
description: "量測圓弧的角展幅並預覽弧形尺寸標註。"
groupId: display
group: Display
groupOrder: 70
category: "Dimensions"
order: 320
inputs:
  - name: "Arc"
    type: "Curve"
    description: "Arc 的曲線。"
  - name: "Offset"
    type: "Number"
    description: "有符號偏移量，使用 Project 長度單位。"
    defaultValue: "0.2"
  - name: "Text size"
    type: "Number"
    description: "文字顯示大小，使用 Project 長度單位，至少 0.0001。"
    defaultValue: "0.1"
  - name: "Override text"
    type: "Text"
    description: "Override text 的文字。"
    defaultValue: ""
outputs:
  - name: "Measurement"
    type: "Number"
    description: "圓弧角展幅，以度表示。"
---

## 使用方式

接入 Arc，Offset 控制標註相對圓弧的偏移，Text size 設定文字大小。Measurement 回傳圓弧角度（度），可用 Override text 更改顯示文字。

## 輸入限制

需要有效圓弧資料。
