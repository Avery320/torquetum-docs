---
title: "Surface from Points"
description: "透過有序點建立平面邊界或 B-spline 曲面網格。"
groupId: surface
group: Surface
groupOrder: 48
category: "Create"
order: 150
inputs:
  - name: "Points"
    type: "Point List"
    description: "平面外框或依 U、V 排列的曲面點清單。"
  - name: "U Rows (0 = Boundary)"
    type: "Number"
    description: "0 表示依外框建面。大於 0 時表示控制網格的 U 方向列數。"
    defaultValue: "0"
  - name: "Interpolate"
    type: "Boolean"
    description: "控制網格模式下啟用時使曲面通過輸入的網格點。"
    defaultValue: "false"
outputs:
  - name: "Surface"
    type: "Surface"
    description: "依設定建立的單一 Surface。"
---

## 使用方式

- **U Rows = 0**：依序連接外框點並閉合首尾，適合建立平面多邊形。
- **U Rows ≥ 2**：按 U 方向分列建立 B-spline 曲面。每列的 V 點數由 Points 數量除以 U Rows 得到。關閉 Interpolate 會將輸入點當作控制點，開啟則建立通過這些點的插值曲面。

例如 12 個點與 U Rows = 3 會形成 3 × 4 的網格。完成後可使用 Surface Control Net 或 Divide Surface 檢視。

## 輸入限制

邊界模式至少需要三個不同且不共線的共面點，外框不可自交。網格模式須為整數的 U 列數，點數能整除列數，且 U、V 兩方向各至少有兩個點。

## 相關 Node

[Boundary Surface](boundary-surface.md)、[Surface Control Net](surface-control-net.md)、[Divide Surface](divide-surface.md)、[Set Surface Control Points](set-surface-control-points.md)。
