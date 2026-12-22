---
title: "Counter Steps"
description: "每次接收 Action 後依序輸出數值列表中的下一項。"
groupId: flow
group: Flow
groupOrder: 90
category: Counters
order: 90
inputs:
  - name: "In"
    type: "Action"
    description: "接收上游 Flow 的執行訊號。"
  - name: "Steps"
    type: "Number List"
    description: "依序執行的數值列表。"
outputs:
  - name: "Action"
    type: "Action"
    description: "觸發後續 Action。"
  - name: "Value"
    type: "Number"
    description: "當次觸發對應的數值。"
---

## 使用方式

將 Number List 接到 Steps，再以 Trigger 或其他 Action 驅動。當列表為 10、20、30 時，觸發後會循環輸出三個數值。列表沒有資料時不觸發輸出。
