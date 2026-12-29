---
title: "ShrinkWrap"
description: "對一個 Mesh 或一組點建立包覆網格。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Operations"
order: 350
inputs:
  - name: "Mesh or Points"
    type: "Geometry List"
    description: "Mesh or Points 的幾何清單。"
  - name: "Target Edge Length (0 = Auto)"
    type: "Number"
    description: "目標取樣邊長，0 為自動尺度。"
    defaultValue: "0"
  - name: "Signed Offset"
    type: "Number"
    description: "有符號包覆偏移，採 Project 長度單位。"
    defaultValue: "0"
  - name: "Smoothing Passes"
    type: "Number"
    description: "Smoothing Passes 的數值，至少 0。"
    defaultValue: "0"
  - name: "Optimization (%)"
    type: "Number"
    description: "網格簡化優化百分比。"
    defaultValue: "0"
  - name: "Fill Mesh Holes"
    type: "Boolean"
    description: "Fill Mesh Holes 的布林值。"
    defaultValue: "false"
outputs:
  - name: "Mesh"
    type: "Mesh"
    description: "求值後的離散網格。"
---

## 使用方式

將一個 Mesh 或 Points 清單接入，Target Edge Length 控制取樣精度，0 採自動尺度。Signed Offset 調整包覆偏移，Smoothing Passes 與 Optimization 調整平滑及網格簡化。開放網格可使用 Fill Mesh Holes 嘗試封閉邊界。

## 輸入限制

來源須為一個 Mesh 或純點清單。資料退化時需指定有效取樣尺度，孔洞封閉需要有效的邊界。
