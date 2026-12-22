---
title: "Is Undefined"
description: "判斷輸入 Value 是否缺失或為 undefined。"
groupId: flow
group: Flow
groupOrder: 90
category: Logic
order: 130
inputs:
  - name: "In"
    type: "Action"
    description: "接收上游 Flow 的執行訊號。"
  - name: "Value"
    type: "Value"
    description: "要檢查的輸入項目。"
outputs:
  - name: "True"
    type: "Action"
    description: "輸入缺失或為 undefined 時觸發。"
  - name: "False"
    type: "Action"
    description: "輸入有定義時觸發。"
  - name: "Is Undefined"
    type: "Boolean"
    description: "判斷結果。"
---

## 使用方式

先連接待檢查資料，再以 Action 驅動。可透過 True 分支處理缺失輸入，False 分支執行需要有效資料的後續控制。
