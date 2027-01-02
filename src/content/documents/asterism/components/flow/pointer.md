---
title: "Pointer"
description: "將 Workspace 的不同指標操作分別輸出至 Action 分支。"
groupId: flow
group: Flow
groupOrder: 90
category: Viewport
order: 190
outputs:
  - name: "Down"
    type: "Action"
    description: "對應的 Workspace 指標事件。"
  - name: "Up"
    type: "Action"
    description: "對應的 Workspace 指標事件。"
  - name: "Move"
    type: "Action"
    description: "對應的 Workspace 指標事件。"
  - name: "Wheel"
    type: "Action"
    description: "對應的 Workspace 指標事件。"
  - name: "Pick"
    type: "Action"
    description: "對應的 Workspace 指標事件。"
  - name: "Tap"
    type: "Action"
    description: "對應的 Workspace 指標事件。"
  - name: "Double Tap"
    type: "Action"
    description: "對應的 Workspace 指標事件。"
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

完成 Graph 求值後使用 Run Flow 開始監聽，將所需事件分支接到後續 Action。Event 可連接 Get Event Data 讀取事件的座標及命中詳情。
