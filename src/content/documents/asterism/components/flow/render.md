---
title: "Render"
description: "於動畫時間推進時提供 Frame Action 與經過時間。"
groupId: flow
group: Flow
groupOrder: 90
category: Viewport
order: 160
outputs:
  - name: "Frame"
    type: "Action"
    description: "動畫時間前進時發出的 Action。"
  - name: "Delta Time (ms)"
    type: "Number"
    description: "自上次輸出以來經過的毫秒數。"
  - name: "Elapsed Time (ms)"
    type: "Number"
    description: "自這次來源執行起累計經過的毫秒數。"
controls:
  - name: "Run Flow"
    type: "Button"
    description: "啟動這個事件來源。"
  - name: "Stop Flow"
    type: "Button"
    description: "取消此來源的流程及待執行事件。"
---

## 使用方式

將 Frame 接到要更新的控制或顯示節點，完成 Graph 求值後使用 Run Flow。一般流程跟隨 Workspace 動畫畫面，與 Workcell 動作相連時跟隨 Project 虛擬時間向前推進。可用已排定的程序、設備運動或等待推進虛擬時間。Pause 與回看記錄期間保留已記錄的狀態。
