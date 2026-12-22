---
title: "Set Signal"
description: "設定 Workcell 虛擬 DO 或 DI 的布林狀態並觸發相關設備。"
groupId: simulation
group: Workcell
groupOrder: 95
category: Signal
order: 80
inputs:
  - name: "In"
    type: "Action"
    description: "接收 Flow 的執行訊號。"
  - name: "Signal"
    type: "Signal"
    description: "選填。由其他節點提供虛擬訊號引用，已包含 Type 與 Channel。"
  - name: "Type"
    type: "Text"
    description: "未連接 Signal 時，指定數位輸出或數位輸入。"
    defaultValue: "DO"
    options: "DO / DI"
  - name: "Channel"
    type: "Number"
    description: "未連接 Signal 時，指定 1 至 4096 的整數通道。"
    defaultValue: "1"
  - name: "Value"
    type: "Boolean"
    description: "要寫入的訊號狀態。"
    defaultValue: "true"
outputs:
  - name: "Done"
    type: "Action"
    description: "動作成功完成後觸發。"
  - name: "Error"
    type: "Action"
    description: "動作失敗時觸發，可用於錯誤處理。"
  - name: "Value"
    type: "Boolean"
    description: "動作完成時寫入的值。"
  - name: "Message"
    type: "Text"
    description: "發生錯誤時的訊息。"
---

## 使用方式

設定 Type、Channel 與 Value，再接入 Flow Action。例如 Gripper 的 Close DO 為 1 時，將 DO 1 設為 true 可觸發抓取，設為 false 則釋放。先確認相應設備已經透過 Register Device 或 Playback 註冊。

虛擬訊號在 Project 的同一 Workcell Run 共用。可用 [Get Signal](get-signal.md) 讀取，或由 [On Signal Changed](on-signal-changed.md) 接收狀態變化。此節點使用本地虛擬 I/O。
