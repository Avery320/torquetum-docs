---
title: "Closest Point Index"
description: "取得 Point List 中最近點的位置索引，Index 從 0 開始。"
groupId: point
group: Point
groupOrder: 40
category: "Extract"
order: 80
inputs:
  - name: "Points"
    type: "Point List"
    description: "用於搜尋的非空點清單；索引依各分支內的項目順序計算。"
  - name: "Point"
    type: "Point"
    description: "搜尋的參考位置；未連線時使用原點。"
    defaultValue: "(0, 0, 0)"
outputs:
  - name: "Index"
    type: "Number"
    description: "最近點的零起算索引；等距時選擇較前面的項目。"
---

## 使用方式

接入候選點清單與查詢點，使用 Index 取回該分支清單中的對應項目。每個 Data Tree 分支獨立從 0 開始，不是跨分支的總索引。

Index 從 0 起算，例如第一個點的 Index 為 0。

## 輸入限制

Points 必須是非空 Point List。多個候選點等距時，取原始清單中較前面的項目。

## 相關 Node

[Closest Point](closest-point.md)、[Closest Point Distance](closest-point-distance.md)。
