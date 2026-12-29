---
title: "Sub List"
description: "擷取 Start 至 End 的清單區間，並回傳原始索引。"
groupId: list
group: List
groupOrder: 80
category: "Get"
order: 370
inputs:
  - name: "List"
    type: "Value List"
    description: "待處理的清單；每個 Data Tree 分支獨立操作。"
  - name: "Start"
    type: "Number"
    description: "片段開始索引。"
    defaultValue: "0"
  - name: "End"
    type: "Number"
    description: "片段結束邊界，不含該位置。"
    defaultValue: "1"
  - name: "Wrap"
    type: "Boolean"
    description: "允許沿清單循環擷取片段。"
    defaultValue: "false"
outputs:
  - name: "List"
    type: "Value List"
    description: "操作後的項目清單，保留項目的原有資料型別。"
  - name: "Indices"
    type: "Value List"
    description: "輸出項目各自的原始零起算索引。"
---

## 使用方式

區間包含 Start、排除 End。List=[A,B,C,D]、Start=1、End=3 時得到 [B,C] 與 [1,2]。啟用 Wrap 後，Start=3、End=1 會跨越末端，得到 [D,A]。

## 輸入限制

Start 和 End 須為整數。未啟用 Wrap 時依一般清單片段規則處理負索引及越界端點；啟用時按長度循環，跨越多圈可產生重複項目。

## 相關 Node

[List Item](list-item.md)、[List Length](list-length.md)、[Geometry 參數](../parameter/geometry.md)。
