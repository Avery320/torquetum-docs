---
title: Construct Domain
description: 使用 Start 與 End 建立保留端點順序的數值區間。
groupId: parameter
group: Parameter
groupOrder: 30
category: Create
order: 50
inputs:
  - name: Start
    type: Number
    description: 有限的區間起點。
    defaultValue: "0"
  - name: End
    type: Number
    description: 有限的區間終點。
    defaultValue: "1"
outputs:
  - name: Domain
    type: Interval
    description: 依 Start、End 順序傳遞的 Interval。
---

## 使用方式

設定 Start 與 End，將 Domain 連接到接受 Interval 的輸入。兩個端點也可接入 Number 資料。輸入 List 時，會依共用逐項配對規則建立多個 Domain。

## 輸入限制

Start 與 End 可以相等或反向。需要遞增範圍的幾何元件會檢查 End 是否大於 Start。Remap Numbers 的來源兩端必須相異。

## 範例

Start 設為 -2、End 設為 3，輸出區間 `[-2, 3]`。可連接 [Panel](panel.md) 查看結果。

## 相關 Node

[Deconstruct Domain](../math/deconstruct-domain.md)、[Remap Numbers](../math/remap.md)、[Panel](panel.md)。
