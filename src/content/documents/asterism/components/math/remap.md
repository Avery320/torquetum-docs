---
title: "Remap Numbers"
description: "把數值依比例映射至目標區間，同時提供外推與限幅結果。"
groupId: math
group: Math
groupOrder: 60
category: "Domain"
order: 250
inputs:
  - name: "Number"
    type: "Number"
    description: "要映射的有限數值。"
    defaultValue: "0.5"
  - name: "Source"
    type: "Interval"
    description: "來源區間，兩端必須相異。未接線時使用 Source Low 與 Source High。"
  - name: "Target"
    type: "Interval"
    description: "目標區間，可反向。未接線時使用 Target Low 與 Target High。"
  - name: "Source Low"
    type: "Number"
    description: "來源範圍第一端點。"
    defaultValue: "0"
  - name: "Source High"
    type: "Number"
    description: "來源範圍第二端點，不可與 Source Low 相同。"
    defaultValue: "1"
  - name: "Target Low"
    type: "Number"
    description: "目標第一端點。"
    defaultValue: "1"
  - name: "Target High"
    type: "Number"
    description: "目標第二端點。"
    defaultValue: "2"
outputs:
  - name: "Mapped"
    type: "Number"
    description: "保留外推的映射結果。"
  - name: "Clipped"
    type: "Number"
    description: "限於 Target 的兩個端點之間。"
---

## 使用方式

將 Bounds 接到 Source，再接入目標 Domain。將 `8` 從 `[0, 4]` 映射到 `[0, 1]` 時，Mapped 為 `2`，Clipped 為 `1`。改接 `[1, 0]` 會反轉映射方向。

## 相關 Node

[Bounds](bounds.md)、[Construct Domain](../parameter/construct-domain.md)、[Clamp](clamp.md)。
