---
title: "One Number"
description: "對 Number 套用選定的單值數學函數，包含取整、對數、三角函數與角度轉換。"
groupId: math
group: Math
groupOrder: 60
category: "Operations"
order: 40
inputs:
  - name: "Number"
    type: "Number"
    description: "要運算的有限數值。"
    defaultValue: "1"
outputs:
  - name: "Result"
    type: "Number"
    description: "所選運算的有限數值結果。"
controls:
  - name: "Operation"
    type: "Select"
    description: "選擇單值函數。"
    defaultValue: "absolute"
    options: "absolute / negate / ln / log10 / tenPow / round / floor / ceil / sqrt / sin / cos / tan / asin / acos / atan / exp / radToDeg / degToRad"
---

## 使用方式

absolute 取絕對值、negate 反號；round／floor／ceil 取整；ln／log10 求對數，tenPow／exp 求指數。

sin、cos、tan 輸入弧度；asin、acos、atan 輸出弧度。degToRad 與 radToDeg 用於轉換，不能因 Rotate 或 Vector Angle 使用度數就直接把同樣數字當成弧度。

## 輸入限制

輸入與結果須有限。ln／log10 要求正值，sqrt 要求非負值，asin／acos 要求 -1 至 1；超出函數有效範圍或溢位會回報錯誤。round 使用 JavaScript Math.round，不是 Slider 自訂的精度處理。

## 相關 Node

[Pi](pi.md)、[Round To Decimals](round-to-decimals.md)、[Vector Angle](../vector/vector-angle.md)。
