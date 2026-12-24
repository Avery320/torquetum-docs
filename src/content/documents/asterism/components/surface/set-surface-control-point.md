---
title: "Set Surface Control Point"
description: "依 U、V 索引修改單一曲面的控制點。"
groupId: surface
group: Surface
groupOrder: 48
category: "Operations"
order: 300
inputs:
  - name: "Surface"
    type: "Surface"
    description: "具有 B-spline 控制網格的單一 Surface。"
  - name: "U Index"
    type: "Number"
    description: "零起始的 U 方向索引。"
    defaultValue: "1"
  - name: "V Index"
    type: "Number"
    description: "零起始的 V 方向索引。"
    defaultValue: "1"
  - name: "Point"
    type: "Point"
    description: "控制點的新位置。"
outputs:
  - name: "Surface"
    type: "Surface"
    description: "依修改後控制點建立的 Surface。"
---

## 使用方式

先用 Surface Control Net 讀取 U Count、V Count 及 Control Points。設定目標 U Index、V Index 後，將新位置接入 Point。例如索引 (1, 1) 代表第二列的第二個控制點。需要批次修改時可使用 Set Surface Control Points。

## 輸入限制

U、V 為網格範圍內的非負整數。透過 Surface from Points 建立且未開啟 Interpolate 的顯式控制網格可編輯所有控制點。其他原生 B-spline 曲面只能修改內部控制點，以維持裁切邊界。

## 相關 Node

[Surface Control Net](surface-control-net.md)、[Surface from Points](surface-from-points.md)、[Set Surface Control Points](set-surface-control-points.md)。
