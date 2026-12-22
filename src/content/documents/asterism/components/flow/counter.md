---
title: "Counter"
description: "每次接收 Action 輸出目前數值，隨後依 Step 遞增或遞減。"
groupId: flow
group: Flow
groupOrder: 90
category: Counters
order: 70
inputs:
  - name: "In"
    type: "Action"
    description: "接收上游 Flow 的執行訊號。"
  - name: "Start"
    type: "Number"
    description: "初始數值。"
    defaultValue: "0"
  - name: "Step"
    type: "Number"
    description: "每次 Action 後的數值增量。"
    defaultValue: "1"
outputs:
  - name: "Action"
    type: "Action"
    description: "觸發後續 Action。"
  - name: "Value"
    type: "Number"
    description: "當次觸發對應的數值。"
---

## 使用方式

使用 Start、Trigger 或 Interval 觸發 Counter。預設 Start 為 0、Step 為 1，輸出依序為 0、1、2。計數狀態屬於目前 Flow Run，因此可用來標記製程週次。
