---
title: Geometry Output
description: 按 Send 發布一份幾何資料樹，供配對的外部程式讀取。
groupId: exchange
group: Exchange
groupOrder: 35
category: ""
order: 20
inputs:
  - name: Geometry
    type: Geometry Tree
    description: 要發布的幾何資料，可用 Merge 將多個來源接入同一棵樹。
controls:
  - name: ID
    type: Text
    description: 外部程式以此 ID 讀取已發布的資料。
    defaultValue: "空字串"
  - name: Send
    type: Button
    description: 發布目前接入的幾何快照。
---

## 使用方式

接上要發送的幾何，填入 ID，例如 `result`，確認 Graph 已完成求值再按 Send。重新開啟專案或取消求值後，可先使用 Run Asterism。在 Grasshopper，把已配對的 Project 接到 Nuncius 的 Read Geometry，填入相同 ID，再按接到 Read 的 Grasshopper Button。

每次按 Send 都會發布當下的快照。相同 ID 的新快照會取代待讀的上一筆。接收端確認取用後，該筆待讀資料會釋放。若要讀取改動後的幾何，請再按一次 Send。

在此節點的 Geometry 輸入連接埠設定 Flatten、Graft 或 Simplify 時，Send 會發布套用修飾後的 Data Tree。

## 輸入限制

同一專案內啟用的 Geometry Output 須使用唯一 ID，並接入已完成求值的有效幾何。ID 可用英文字母、數字、連字號和底線。

## 相關 Node

[Geometry Input](geometry-input.md) · [Merge](../list/merge.md) · [Tor API 幾何交換](https://github.com/Avery320/torquetum-api#readme)
