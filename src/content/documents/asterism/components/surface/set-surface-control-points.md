---
title: "Set Surface Control Points"
description: "以一組控制點索引與新位置一次更新 B-spline 曲面。"
groupId: surface
group: Surface
groupOrder: 48
category: "Operations"
order: 310
inputs:
  - name: "Surface"
    type: "Surface"
    description: "具有 B-spline 控制網格的單一 Surface。"
  - name: "Indices"
    type: "Number List"
    description: "各待修改控制點的零起始線性索引，使用 U Index × V Count + V Index。"
  - name: "Points"
    type: "Point List"
    description: "與 Indices 一一對應的新控制點座標。"
outputs:
  - name: "Surface"
    type: "Surface"
    description: "批次修改控制點後的 Surface。"
---

## 使用方式

從 Surface Control Net 取得 V Count，計算需要修改的線性索引。若 V Count = 4，欲修改 (1, 1) 和 (1, 2) 時，Indices 應為 [5, 6] 並提供兩個新 Point。一次運算會更新整組點的位置。

## 輸入限制

索引須為不同的有效可編輯整數，且數量與 Points 相同。顯式非插值的控制網格可編輯外圈。其他原生 B-spline 曲面保留裁切邊界，只允許內部控制點。

## 相關 Node

[Surface Control Net](surface-control-net.md)、[Set Surface Control Point](set-surface-control-point.md)、[Surface from Points](surface-from-points.md)。
