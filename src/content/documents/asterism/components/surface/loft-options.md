---
title: "Loft Options"
description: "集中組裝 Loft 閉合、週期、方向對齊及重建設定。"
groupId: surface
group: Surface
groupOrder: 48
category: "Create"
order: 260
inputs:
  - name: "Closed"
    type: "Boolean"
    description: "封閉狀態或封閉選項。"
    defaultValue: "false"
  - name: "Periodic"
    type: "Boolean"
    description: "週期性設定或判斷結果。"
    defaultValue: "false"
  - name: "Straight"
    type: "Boolean"
    description: "Straight 的布林值。"
    defaultValue: "false"
  - name: "Periodic Sections"
    type: "Number"
    description: "Periodic Sections 的數值，至少 1。"
    defaultValue: "10"
  - name: "Tolerance"
    type: "Number"
    description: "幾何容差，使用 Project 長度單位，至少 0。"
    defaultValue: "1e-06"
  - name: "Parametrization"
    type: "Select"
    description: "Parametrization 的文字。"
    defaultValue: "kernel-default"
    options: "Kernel Default / Chord Length / Centripetal / Iso Parametric。接線值依序為 kernel-default / chord-length / centripetal / iso-parametric。"
  - name: "Align Directions and Seams"
    type: "Boolean"
    description: "在放樣前對齊截面方向及接縫。"
    defaultValue: "false"
  - name: "Rebuild Point Count"
    type: "Number"
    description: "放樣前重建截面的控制點數，0 停用。"
    defaultValue: "0"
  - name: "Refit Tolerance"
    type: "Number"
    description: "放樣前的曲線擬合容差，0 停用。"
    defaultValue: "0"
outputs:
  - name: "Loft Options"
    type: "Loft Options"
    description: "Loft Options 的資料。"
---

## 使用方式

設定 Loft 的 Closed、Periodic、Parametrization 等建構條件。可再指定 Align Directions and Seams、Rebuild Point Count 或 Refit Tolerance，將整組 Loft Options 接入 Loft 即可共用設定。

## 輸入限制

Periodic 須與 Closed 配合，Periodic Sections 為正整數。Rebuild Point Count 及 Refit Tolerance 設為 0 時停用相應處理。
