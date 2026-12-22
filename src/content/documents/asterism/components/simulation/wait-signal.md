---
title: "Wait Signal"
description: "等待指定虛擬訊號達到預期狀態，支援虛擬時間 Timeout。"
groupId: simulation
group: Workcell
groupOrder: 95
category: Signal
order: 110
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
  - name: "Expected Value"
    type: "Boolean"
    description: "等待的訊號值。"
    defaultValue: "true"
  - name: "Timeout (s)"
    type: "Number"
    description: "最大等待時間（虛擬秒），須大於或等於零。"
    defaultValue: "1"
outputs:
  - name: "Done"
    type: "Action"
    description: "動作成功完成後觸發。"
  - name: "Error"
    type: "Action"
    description: "動作失敗時觸發，可用於錯誤處理。"
  - name: "Value"
    type: "Boolean"
    description: "達到預期條件後輸出的值。"
  - name: "Message"
    type: "Text"
    description: "發生錯誤時的訊息。"
---

## 使用方式

例如啟動 Conveyor 後，透過 Wait Signal 等待 Sensor 的 DI 2 為 true，Done 再接下一段操作。訊號已符合條件時立即完成。否則等待值改變，逾時時由 Error 及 Message 提供結果。

暫停播放時虛擬時間停止推進。等待中的 Action 允許其他 Flow 動作繼續處理訊號。
