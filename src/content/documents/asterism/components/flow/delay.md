---
title: "Delay"
description: "每次接收 Action 後等待指定時間，到期觸發 Done。"
groupId: flow
group: Flow
groupOrder: 90
category: Time
order: 60
inputs:
  - name: "In"
    type: "Action"
    description: "接收上游 Flow 的執行訊號。"
  - name: "Delay (ms)"
    type: "Number"
    description: "等待時間（毫秒），須大於或等於 0。"
    defaultValue: "1000"
outputs:
  - name: "Done"
    type: "Action"
    description: "完成後發出的 Action。"
---

## 使用方式

將上游 Action 接到 In，再由 Done 接下一個動作。Delay 為 1000 ms 表示等待一秒。一般 Flow 依瀏覽器時間排程，Workcell Flow 依 Project 虛擬時間排程，暫停播放時停止推進。可透過 Stop Flow 取消未完成的等待。
