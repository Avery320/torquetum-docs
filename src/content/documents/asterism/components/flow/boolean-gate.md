---
title: "Boolean Gate"
description: "依目前布林條件選擇 True 或 False 的 Action 分支。"
groupId: flow
group: Flow
groupOrder: 90
category: Logic
order: 110
inputs:
  - name: "In"
    type: "Action"
    description: "接收上游 Flow 的執行訊號。"
  - name: "Condition"
    type: "Boolean"
    description: "分流判斷條件。"
    defaultValue: "false"
outputs:
  - name: "True"
    type: "Action"
    description: "條件為 true 時觸發。"
  - name: "False"
    type: "Action"
    description: "條件為 false 時觸發。"
---

## 使用方式

將 Workcell Get Signal 或 On Signal Changed 的 Value 接至 Condition，Action 接入 In。True / False 各自連到對應的控制動作，可依虛擬設備訊號進行流程分支。
