---
title: "Extend Curve"
description: "從曲線的起點或終點延伸指定長度。"
groupId: curve
group: Curve
groupOrder: 46
category: "Operations"
order: 900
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
  - name: "Extension"
    type: "Select"
    description: "延伸的曲線形式，Smooth 沿平滑方向、Line 使用直線、Arc 使用圓弧。"
    defaultValue: "smooth"
    options: "Smooth / Line / Arc。接線值依序為 smooth / line / arc。"
outputs:
  - name: "Curve"
    type: "Curve"
    description: "包含原曲線與延伸部分的 Curve，保留來源 Domain。"
---

## 使用方式

將 Curve 接入，依 Start Extension 和 End Extension 指定端點延伸長度。Extension 選擇 Smooth、Line 或 Arc 延伸方式。只延伸一端時，另一端設為 0。

## 輸入限制

長度非負，來源須為可延伸的曲線。延伸方式須與端點幾何相容。

## 相關 Node

[End Points](end-points.md)、[Blend Curves](blend-curves.md)。
