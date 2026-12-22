---
title: "Get Signal"
description: "讀取指定虛擬訊號在目前播放時間的狀態。"
groupId: simulation
group: Workcell
groupOrder: 95
category: Signal
order: 90
inputs:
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
outputs:
  - name: "Value"
    type: "Boolean"
    description: "當前布林狀態。尚未設定的訊號為 false。"
---

## 使用方式

設定訊號類型及通道，或連接 Signal 引用。例如讀取 Gripper 的 Holding DI 1，並將 Value 接到 Flow 的 Boolean Gate 作為條件。播放及時間跳轉時可以讀取對應時間的訊號。
