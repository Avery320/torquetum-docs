---
title: "Trigger"
description: "每次觸發時執行一次下游 Action。"
groupId: flow
group: Flow
groupOrder: 90
category: Actions
order: 20
outputs:
  - name: "Action"
    type: "Action"
    description: "觸發後續 Action。"
controls:
  - name: "Trigger"
    type: "Button"
    description: "每次按下時發送一次 Action。"
  - name: "Stop Flow"
    type: "Button"
    description: "停止此來源及待執行流程。"
---

## 使用方式

將 Action 接到後續控制節點，完成 Graph 求值後使用 Trigger 手動發送 Action。可用於多次試運轉或手動切換設備。在 Workcell 回看已記錄的時間時，須先回到最新執行位置才能再次觸發。
