---
title: "Divide Domain"
description: "由起點到終點等分區間，產生各個子區間。"
groupId: math
group: Math
groupOrder: 60
category: "Domain"
order: 280
inputs:
  - name: "Domain"
    type: "Interval"
    description: "要等分的區間。"
    defaultValue: "[0, 1]"
  - name: "Count"
    type: "Number"
    description: "段數，須為 1 至 1,000,000 的整數。"
    defaultValue: "10"
outputs:
  - name: "Segments"
    type: "Interval List"
    description: "依 Domain 原始方向排列的子區間。"
---

將 `[2, 8]` 等分成兩段，得到 `[2, 5]` 與 `[5, 8]`。如果流程需要的是數列端點 `[2, 5, 8]`，使用 [Range](range.md)。
