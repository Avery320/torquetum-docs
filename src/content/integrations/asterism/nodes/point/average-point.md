---
title: "Average Point"
description: "對同一分支 Point List 的 X、Y、Z 分量分別取算術平均，得到平均位置。"
groupId: point
group: Point
groupOrder: 40
category: "Extract"
order: 20
inputs:
  - name: "Points"
    type: "Point List"
    description: "要計算平均位置的非空點清單；各分支分開處理。"
outputs:
  - name: "Point"
    type: "Point"
    description: "該分支所有點的算術平均位置。"
---

## 使用方式

將點清單接到 Points，每個 Data Tree 分支會分別計算一個平均點。此節點支援 Preview 與 Bake。

每個輸入項目的權重相同，重複點也會重複計入；這不是 Curve 長度中心、Surface 面積重心或 BRep 體積重心。

## 輸入限制

每個待計算的清單至少要有一項。接入 Plane 時以其原點計算平均位置。

## 範例

`(0, 0, 0)` 與 `(2, 4, 0)` 的平均點為 `(1, 2, 0)`。

## 相關 Node

[Point XYZ](point-xyz.md)、[Closest Point](closest-point.md)。
