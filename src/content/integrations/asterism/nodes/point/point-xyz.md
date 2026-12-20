---
title: "Point XYZ"
description: "使用 X、Y、Z 座標建立 Point，可直接預覽或 Bake 到 Workspace。"
groupId: point
group: Point
groupOrder: 40
category: "Create"
order: 10
inputs:
  - name: "X"
    type: "Number"
    description: "X 軸座標；輸入控制項依專案長度單位顯示。"
    defaultValue: "0"
  - name: "Y"
    type: "Number"
    description: "Y 軸座標；輸入控制項依專案長度單位顯示。"
    defaultValue: "0"
  - name: "Z"
    type: "Number"
    description: "Z 軸座標；輸入控制項依專案長度單位顯示。"
    defaultValue: "0"
outputs:
  - name: "Point"
    type: "Point"
    description: "由三個座標建立的正式 Point 幾何。"
---

## 使用方式

直接輸入座標，或將 Number 接到 X、Y、Z。三個輸入採逐項配對，同一分支資料長度不同時，較短的一側重複最後一項。

直接輸入和數值接線都以目前的專案長度單位計算。X 的數字若為 `1`，專案從 `m` 切到 `cm` 時，位置會從 `1 m` 重新算成 `1 cm`。

## 輸入限制

座標必須是有限數值；可使用負數與小數。這裡建立的是位置，不是 Vector，也不會建立機械手臂 Frame。

## 相關 Node

[Deconstruct Point](deconstruct-point.md)、[Point Distance](point-distance.md)、[Point 參數](../parameter/point.md)。
