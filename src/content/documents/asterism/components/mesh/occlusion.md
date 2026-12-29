---
title: "Occlusion"
description: "逐點、逐方向發射射線，檢查 Mesh 遮擋。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Get"
order: 300
inputs:
  - name: "Points"
    type: "Point List"
    description: "依輸入次序排列的點。"
  - name: "Obstructions"
    type: "Mesh List"
    description: "Obstructions 的網格清單。"
    defaultValue: "[]"
  - name: "Ray Directions"
    type: "Vector List"
    description: "Ray Directions 的向量清單。"
outputs:
  - name: "Occluded Rays"
    type: "Boolean Tree"
    description: "各取樣點對每個射線方向的遮擋判斷。"
  - name: "Hit Counts"
    type: "Number List"
    description: "每個取樣點的被遮擋射線數量。"
  - name: "Fraction Occluded"
    type: "Number List"
    description: "被遮擋射線數除以射線總數。"
---

## 使用方式

Points 為取樣位置，Obstructions 為遮擋網格，Ray Directions 為從每個點向外測試的方向。Occluded Rays 每個取樣點一個布林分支，另回傳命中次數和遮擋比例。

## 輸入限制

每個射線方向須非零。
