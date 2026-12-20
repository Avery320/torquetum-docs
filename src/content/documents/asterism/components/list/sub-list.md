---
title: "Sub List"
description: "取出 Start 到 End 的清單片段，包含 Start、不包含 End。"
groupId: list
group: List
groupOrder: 80
category: "Get"
order: 120
inputs:
  - name: "List"
    type: "Value List"
    description: "待處理的清單；每個 Data Tree 分支獨立操作。"
  - name: "Start"
    type: "Number"
    description: "非負整數起始索引。"
    defaultValue: "0"
  - name: "End"
    type: "Number"
    description: "非負整數結束索引，不包含在結果中。"
    defaultValue: "1"
outputs:
  - name: "List"
    type: "Value List"
    description: "操作後的項目清單，保留項目的原有資料型別。"
---

## 使用方式

使用 JavaScript slice 的片段規則。例如 [A, B, C, D]、Start 1、End 3，得到 [B, C]。不會將片段補齊到指定長度。

## 輸入限制

Start／End 必須非負整數，不支援負索引。End 超過長度時取至末端；Start 超過長度或 Start ≥ End 時得到空清單，不是自動交換端點。

此節點沒有獨立的幾何 Preview 或 Bake；輸出若全是幾何，可再接 Geometry 參數來預覽或 Bake。

## 相關 Node

[List Item](list-item.md)、[List Length](list-length.md)、[Geometry 參數](../parameter/geometry.md)。
