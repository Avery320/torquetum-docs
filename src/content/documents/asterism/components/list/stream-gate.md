---
title: "Stream Gate"
description: "將一整棵 Data Tree 送往指定的動態輸出插槽。"
groupId: list
group: List
groupOrder: 80
category: "Get"
order: 360
inputs:
  - name: "Tree"
    type: "Data Tree"
    description: "完整的 Data Tree。"
  - name: "Gate"
    type: "Number"
    description: "決定輸出位置的零起算插槽索引。"
    defaultValue: "0"
outputs:
  - name: "Stream 0…"
    type: "Data Tree"
    description: "動態輸出插槽，被選中的插槽收到完整 Input Tree。"
---

## 使用方式

將 Tree 接入，Gate=0 時資料從 Stream 0 輸出；Gate=2 時從 Stream 2 輸出，其他插槽無資料。輸出插槽可隨 Gate 自動增加。

## 輸入限制

Gate 為有效的非負插槽索引。
