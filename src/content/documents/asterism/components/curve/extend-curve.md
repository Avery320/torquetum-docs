---
title: "Extend Curve"
description: "從曲線的起點或終點延伸指定長度。"
groupId: curve
group: Curve
groupOrder: 46
category: "Operations"
order: 320
inputs:
  - name: "Curve"
    type: "Curve"
    description: "要延伸的來源曲線。"
  - name: "Start Extension"
    type: "Number"
    description: "由起點向外延伸的長度，使用專案長度單位。"
    defaultValue: "0"
  - name: "End Extension"
    type: "Number"
    description: "由終點向外延伸的長度，使用專案長度單位。"
    defaultValue: "1"
outputs:
  - name: "Curve"
    type: "Curve"
    description: "包含原曲線與延伸部分的 Curve，保留來源 Domain。"
---

## 使用方式

將 Curve 接入後，分別指定 Start Extension 和 End Extension。若只要延伸其中一端，另一端長度設為 0。可搭配 End Points 檢視新端點。

## 輸入限制

兩端長度皆須非負，且至少一端大於 0。來源須為可在指定端點延伸的開放曲線。

## 相關 Node

[End Points](end-points.md)、[Blend Curves](blend-curves.md)。
