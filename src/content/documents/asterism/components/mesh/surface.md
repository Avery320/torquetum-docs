---
title: "Mesh Surface"
description: "依 U/V 分段對曲面進行網格化，支援等弧長及裁切設定。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Convert"
order: 130
inputs:
  - name: "Surface"
    type: "Surface"
    description: "曲面。"
  - name: "U Count"
    type: "Number"
    description: "U 方向數量，至少 1。"
    defaultValue: "10"
  - name: "V Count"
    type: "Number"
    description: "V 方向數量，至少 1。"
    defaultValue: "10"
  - name: "Equalize Span Length"
    type: "Boolean"
    description: "Equalize Span Length 的布林值。"
    defaultValue: "false"
  - name: "Overhang Trims"
    type: "Boolean"
    description: "Overhang Trims 的布林值。"
    defaultValue: "false"
outputs:
  - name: "Mesh"
    type: "Mesh"
    description: "求值後的離散網格。"
---

## 使用方式

設定 U Count、V Count 決定曲面參數網格密度。Equalize Span Length 可調整為較均勻的跨度長度，Overhang Trims 可保留超出裁切邊界的網格區域。結果為可繼續編輯的 Mesh。

## 輸入限制

曲面須有效，U/V Count 為正整數。
