---
title: "Flip Flop"
description: "交替觸發 A 與 B 兩個 Action 分支。"
groupId: flow
group: Flow
groupOrder: 90
category: Logic
order: 100
inputs:
  - name: "In"
    type: "Action"
    description: "接收上游 Flow 的執行訊號。"
outputs:
  - name: "A"
    type: "Action"
    description: "第一次及後續奇數次執行的 Action。"
  - name: "B"
    type: "Action"
    description: "偶數次執行的 Action。"
---

## 使用方式

每次接收 In 便交替切換 A 與 B，適合用一個 Trigger 在兩個預先設定的控制分支之間切換。
