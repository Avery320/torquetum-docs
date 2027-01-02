---
title: "Keyboard"
description: "監聽 Workspace 的指定鍵盤按下或放開事件。"
groupId: flow
group: Flow
groupOrder: 90
category: Actions
order: 30
inputs:
  - name: "Key"
    type: "Text"
    description: "要監聽的鍵名稱或 Key Code，例如 Space。"
    defaultValue: "Space"
  - name: "Event Type"
    type: "Text"
    description: "選擇按下或放開。"
    defaultValue: "Key Down"
    options: "Key Down / Key Up"
outputs:
  - name: "Action"
    type: "Action"
    description: "觸發後續 Action。"
  - name: "Key"
    type: "Text"
    description: "此次事件的鍵值。"
  - name: "Event"
    type: "Value"
    description: "Workspace 事件資料，可接到 Get Event Data。"
controls:
  - name: "Run Flow"
    type: "Button"
    description: "啟動這個事件來源。"
  - name: "Stop Flow"
    type: "Button"
    description: "取消此來源的流程及待執行事件。"
---

## 使用方式

完成 Graph 求值後使用 Run Flow，切回 Workspace 並按下或放開指定按鍵。Action 會觸發後續流程。可將 Event 接入 Get Event Data 讀取鍵盤事件資訊。
