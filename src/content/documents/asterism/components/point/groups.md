---
title: "Point Groups"
description: "依點間距離建立連通群組，保留原始索引。"
groupId: point
group: Point
groupOrder: 40
category: "Extract"
order: 170
inputs:
  - name: "Points"
    type: "Point List"
    description: "依輸入次序排列的點。"
  - name: "Distance"
    type: "Number"
    description: "點間建立連通關係的距離閾值，使用 Project 長度單位。"
    defaultValue: "1"
outputs:
  - name: "Groups"
    type: "Point Tree"
    description: "每個連通群組一個點分支。"
  - name: "Source Indices"
    type: "Number Tree"
    description: "各群組中的原始點索引，分支與 Groups 對應。"
---

## 使用方式

將 Points 與 Distance 接入。兩個點距離符合閾值時視為相連，經由其他點間接相連的點也會歸入同一組。Groups 與 Source Indices 以對應 Data Tree 分支輸出。

## 輸入限制

Distance 必須為非負數。
