---
title: "Surface Control Net"
description: "讀取原生曲面的控制點、權重及 Greville UV 網格。"
groupId: surface
group: Surface
groupOrder: 48
category: "Get"
order: 410
inputs:
  - name: "Surface"
    type: "Surface"
    description: "具有 B-spline 控制網格的單一 Surface。"
outputs:
  - name: "Control Points"
    type: "Point Tree"
    description: "控制點 Data Tree，每個 U 索引形成一個分支，分支內依 V 索引排列。"
  - name: "U Count"
    type: "Number"
    description: "U 方向控制點列數。"
  - name: "V Count"
    type: "Number"
    description: "V 方向每列的控制點數量。"
  - name: "Weights"
    type: "Number Tree"
    description: "與控制點網格對應的有理權重。"
  - name: "Greville UV"
    type: "UV or Point Tree"
    description: "與控制點網格對應的 Greville 參數座標。"
---

## 使用方式

將 Surface 接入，利用 Tree Branch 或 Tree Item 取得特定 U、V 位置的控制點。U Count 與 V Count 可用於建立控制點索引，再接入 Set Surface Control Point 或 Set Surface Control Points 編輯。

Weights 與 Greville UV 使用和 Control Points 相同的 U/V 資料分支排列。Greville UV 提供每個控制點的相關參數位置，控制點本身可能不在曲面上。

## 輸入限制

來源須具有 B-spline 控制網格，控制點位置不一定在實際曲面上。需要對實際曲面取樣時可使用 Divide Surface。

## 相關 Node

[Set Surface Control Point](set-surface-control-point.md)、[Set Surface Control Points](set-surface-control-points.md)、[Divide Surface](divide-surface.md)、[Tree Item](../list/tree-item.md)。
