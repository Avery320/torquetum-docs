---
title: "Stream Filter"
description: "依插槽索引選取一整棵 Data Tree。"
groupId: list
group: List
groupOrder: 80
category: "Get"
order: 350
inputs:
  - name: "Gate"
    type: "Number"
    description: "要選取的來源插槽索引，自 0 起算。"
    defaultValue: "0"
  - name: "Stream 0…"
    type: "Data Tree"
    description: "可動態增加的完整資料樹來源。"
outputs:
  - name: "Tree"
    type: "Data Tree"
    description: "求值後的完整的 Data Tree。"
---

## 使用方式

接入多個 Tree 形式的 Stream，Gate=0 選出第一路、Gate=1 選出第二路，輸出保留所選來源的完整分支結構。

## 輸入限制

Gate 為有效的非負插槽索引，選擇未接線的 Stream 時得到空資料樹。
