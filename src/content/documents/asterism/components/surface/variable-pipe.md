---
title: "Variable Pipe"
description: "沿軌道各位置的指定半徑掃掠圓形截面，建立變徑管曲面。"
groupId: surface
group: Surface
groupOrder: 48
category: "Create"
order: 190
inputs:
  - name: "Rail"
    type: "Curve"
    description: "管道中心軌道曲線。"
  - name: "Parameters"
    type: "Number List"
    description: "沿軌道的正規化位置，從 0 到 1。"
    defaultValue: "[0, 1]"
  - name: "Radii"
    type: "Number List"
    description: "各位置的圓截面半徑，使用專案長度單位。"
  - name: "Caps"
    type: "Select"
    description: "選擇管道端部封閉方式。"
    defaultValue: "flat"
    options: "None / Flat / Round。接線值依序為 none / flat / round。"
outputs:
  - name: "Surface"
    type: "Surface List"
    description: "變徑管的掃掠曲面清單。"
---

## 使用方式

例如 Parameters = [0, 0.5, 1] 並提供 Radii = [1, 2, 1]，可建立先增大再縮小的管道。截面沿軌道自動取得方向，結果可接入 Sew 或後續曲面操作。

Caps 可選 None、Flat 或 Round 決定管道端部是否開放、以平面封端或使用圓形端部。

## 輸入限制

至少兩個位置，第一個必須為 0，最後一個必須為 1，位置嚴格遞增。半徑數量須與位置相同且皆大於 0。過大的半徑或急彎可能造成無效掃掠。

## 相關 Node

[Pipe](pipe.md)、[Sweep](sweep.md)、[Perp Frames](../curve/perp-frames.md)。
