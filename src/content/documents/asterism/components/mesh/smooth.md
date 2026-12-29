---
title: "Smooth Mesh"
description: "依網格鄰接關係平滑頂點位置，支援開放邊界鎖定。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Operations"
order: 460
inputs:
  - name: "Mesh"
    type: "Mesh"
    description: "離散網格。"
  - name: "Iterations"
    type: "Number"
    description: "Iterations 的數值，至少 0。"
    defaultValue: "1"
  - name: "Strength"
    type: "Number"
    description: "作用強度，範圍 0 至 1。"
    defaultValue: "0.5"
  - name: "Skip Naked"
    type: "Boolean"
    description: "Skip Naked 的布林值。"
    defaultValue: "true"
  - name: "Displacement Limit"
    type: "Number"
    description: "Displacement Limit 的數值，使用 Project 長度單位，至少 0。"
outputs:
  - name: "Mesh"
    type: "Mesh"
    description: "求值後的離散網格。"
---

## 使用方式

Strength 控制逐次向鄰點平均位置移動的比例，Iterations 規定次數。Skip Naked 可固定開放邊界，Displacement Limit 可限制總位移。

## 輸入限制

Strength 介於 0 至 1，Iterations 為非負整數，位移限制非負。
