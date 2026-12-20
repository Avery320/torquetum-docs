---
title: "Populate 3D"
description: "在 Box 的三維範圍內，產生可由 Seed 重現的分散點。"
groupId: vector
group: Vector
groupOrder: 50
category: "Grid"
order: 200
inputs:
  - name: "Region"
    type: "Box"
    description: "接入 Center Box 或 Bounding Box 的 Box 輸出。"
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
    description: "盒內新增的點清單，位置依盒子的局部軸與尺寸計算。"
---

## 使用方式

將 [Center Box](../brep/center-box.md) 接入 Region。可先調整 Center Box 的 Plane，指定盒子與點群的方向。

固定 Seed 可重現分布。若需要讓新點避開既有點，將該清單接入 Existing Points。每個區域在未提供 Existing Points 時最多新增 2,048 個點；既有點較多時，若超過運算上限會提示縮減 Count 或 Existing Points。
