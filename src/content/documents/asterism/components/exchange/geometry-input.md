---
title: Geometry Input
description: 從配對的外部程式讀取指定 ID 的幾何資料樹。
groupId: exchange
group: Exchange
groupOrder: 35
category: ""
order: 10
outputs:
  - name: Geometry
    type: Geometry Tree
    description: 這次按 Read 取得的幾何，依 Output 的 Tree 修飾輸出分支與項目。
controls:
  - name: ID
    type: Text
    description: 填入外部程式送出時使用的 ID。
    defaultValue: "空字串"
  - name: Read
    type: Button
    description: 取用這個 ID 最新待讀的資料。
---

## 使用方式

以 Grasshopper 為例，先把已配對的 Project 和 Collection 接到 Nuncius 的 Send Geometry。填入 ID，例如 `fixture`，用接到 Send 的 Grasshopper Button 送出。接著在 Asterism 的 Geometry Input 填同一個 ID，按 Read。發送端可以先送達，接收節點之後再建立。

按 Read 會把暫存資料交給節點，並釋放該筆待讀資料。若 Graph 尚待求值，需要再按 Run Asterism 更新下游結果。之後可用相同 ID 接收更新。要存成 Station 物件時，完成求值後再執行 Bake 或 Bake Geometry Tree。

在此節點的 Geometry 輸出連接埠按右鍵可設定 Flatten、Graft、Simplify，改變接收到的 Data Tree 結構。

## 輸入限制

同一專案內啟用的 Geometry Input 須使用唯一 ID。ID 可用英文字母、數字、連字號和底線，收發時大小寫須相同。

## 相關 Node

[Geometry Output](geometry-output.md) · [Tor API 幾何交換](https://github.com/Avery320/torquetum-api#readme)
