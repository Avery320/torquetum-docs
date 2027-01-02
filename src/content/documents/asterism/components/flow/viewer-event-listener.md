---
title: "Viewer Event Listener"
description: "監聽指定的 Workspace 鍵盤或指標操作。"
groupId: flow
group: Flow
groupOrder: 90
category: Viewport
order: 170
inputs:
  - name: "Event Type"
    type: "Text"
    description: "要監聽的事件類型。"
    defaultValue: "Tap"
    options: "Key Down / Key Up / Down / Up / Move / Wheel / Pick / Tap / Double Tap"
outputs:
  - name: "Action"
    type: "Action"
    description: "觸發後續 Action。"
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

選擇事件類型，完成 Graph 求值後使用 Run Flow，於 Workspace 操作後觸發 Action。將 Event 接到 Get Event Data 可取得相應事件資料。
