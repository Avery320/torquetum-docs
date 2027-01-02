---
title: "Mouse Click"
description: "監聽 Workspace 所選滑鼠按鍵的按下／放開事件。"
groupId: flow
group: Flow
groupOrder: 90
category: Actions
order: 40
inputs:
  - name: "Button"
    type: "Text"
    description: "選擇主要、中鍵或次要按鍵。"
    defaultValue: "Primary"
    options: "Primary / Middle / Secondary"
  - name: "Event Type"
    type: "Text"
    description: "監聽按下或放開。"
    defaultValue: "Down"
    options: "Down / Up"
outputs:
  - name: "Action"
    type: "Action"
    description: "觸發後續 Action。"
  - name: "Button"
    type: "Number"
    description: "按鍵編號（Primary 為 0、Middle 為 1、Secondary 為 2）。"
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

完成 Graph 求值後使用 Run Flow，於 Workspace 進行所選滑鼠按鍵操作。將 Event 接入 Get Event Data 可以進一步讀取座標與命中點。
