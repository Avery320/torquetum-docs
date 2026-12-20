---
title: "Set Surface Control Point"
description: "調整單一曲面的內部控制點，同時保留原有裁切邊界。"
groupId: surface
group: Surface
groupOrder: 48
category: "Operations"
order: 230
inputs:
  - name: "Surface"
    type: "Surface"
    description: "具有 B-spline 控制點網格的單一曲面。"
  - name: "U Index"
    type: "Number"
    description: "待調整控制點的零起始 U 索引，須位於控制網格內部。"
    defaultValue: "1"
  - name: "V Index"
    type: "Number"
    description: "待調整控制點的零起始 V 索引，須位於控制網格內部。"
    defaultValue: "1"
  - name: "Point"
    type: "Point"
    description: "控制點調整後的座標。"
outputs:
  - name: "Surface"
    type: "Surface"
    description: "修改指定控制點後的 Surface。"
---

## 使用方式

先用 Surface Control Net 取得控制點網格，選取某個內部控制點，調整位置後接入 Point，同時指定該點的 U Index 與 V Index。

## 輸入限制

U、V 索引須為整數，且各自介於 1 和 對應方向控制點數減 2 之間。最外圈控制點不可調整，以維持來源曲面的裁切邊界。

## 相關 Node

[Surface Control Net](surface-control-net.md)、[Move](../transform/move.md)。
