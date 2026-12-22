---
title: "Boolean Gate Silent"
description: "第一次接收 Action 時發出對應分支，後續僅在條件變化時觸發。"
groupId: flow
group: Flow
groupOrder: 90
category: Logic
order: 120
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

將周期性 Action 接入 In，並將欲監測的布林值接入 Condition。第一次執行及 Condition 與前一次取樣不同時才輸出對應分支，適合避免相同條件反覆執行。
