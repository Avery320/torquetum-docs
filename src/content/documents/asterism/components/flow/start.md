---
title: "Start"
description: "啟動一次 Action Flow。"
groupId: flow
group: Flow
groupOrder: 90
category: Actions
order: 10
outputs:
  - name: "Action"
    type: "Action"
    description: "觸發後續 Action。"
controls:
  - name: "Run Flow"
    type: "Button"
    description: "啟動這個事件來源。"
  - name: "Stop Flow"
    type: "Button"
    description: "取消此來源的流程及待執行事件。"
---

## 使用方式

將 Action 接到第一個動作的 In，完成 Graph 求值後使用 Run Flow 開始。當接線可達 Workcell Action 或 IK Playback 時，Flow 會使用專案的虛擬時間軸。已有 Run 時，使用 Stop Flow 結束後再執行。停止此來源時會清理其等待中的動作與暫態輸出。
