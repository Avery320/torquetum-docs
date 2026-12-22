---
title: "Counter Min Max"
description: "於最小值與最大值間循環計數。"
groupId: flow
group: Flow
groupOrder: 90
category: Counters
order: 80
inputs:
  - name: "In"
    type: "Action"
    description: "接收上游 Flow 的執行訊號。"
  - name: "Min"
    type: "Number"
    description: "範圍最小值。"
    defaultValue: "0"
  - name: "Max"
    type: "Number"
    description: "範圍最大值。"
    defaultValue: "10"
  - name: "Step"
    type: "Number"
    description: "每次觸發的非零數值增量。"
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

Step 為正時從 Min 開始，超出 Max 後回到 Min。Step 為負時從 Max 開始，低於 Min 後回到 Max。Min 須小於或等於 Max。例如 Min 0、Max 2、Step 1，可輸出 0、1、2、0。
