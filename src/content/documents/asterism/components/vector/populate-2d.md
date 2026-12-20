---
title: "Populate 2D"
description: "在直角矩形的平面範圍內，產生可由 Seed 重現的分散點。"
groupId: vector
group: Vector
groupOrder: 50
category: "Grid"
order: 190
inputs:
  - name: "Region"
    type: "Rectangle"
    description: "接入 Radius 為 0 的 Rectangle，或 Square Grid、Rectangular Grid 的 Cells。"
  - name: "Count"
    type: "Number"
    description: "每個 Region 要加入的點數，須為非負整數。設為 0 時輸出空清單。"
    defaultValue: "10"
  - name: "Seed"
    type: "Number"
    description: "固定的整數種子。相同輸入與 Seed 會產生相同的點。"
    defaultValue: "1"
  - name: "Existing Points"
    type: "Point List"
    description: "選用的點清單。新點分布會考量這些點的位置。"
outputs:
  - name: "Population"
    type: "Point List"
    description: "每個區域內新增的點清單，點位於矩形本身的平面。"
---

## 使用方式

將 [Square Grid](square-grid.md) 的 Cells 接入 Region，Count 為 3 時，每個格框各得到三個新點。

固定 Seed 可重現分布。若需要讓新點避開既有點，將該清單接入 Existing Points。每個區域在未提供 Existing Points 時最多新增 2,048 個點；既有點較多時，若超過運算上限會提示縮減 Count 或 Existing Points。
