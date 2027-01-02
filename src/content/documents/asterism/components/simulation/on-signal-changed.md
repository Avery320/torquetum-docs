---
title: "On Signal Changed"
description: "在虛擬訊號值改變時啟動 Flow，並傳遞事件資料。"
groupId: simulation
group: Workcell
groupOrder: 95
category: Signal
order: 100
inputs:
  - name: "Signal"
    type: "Signal"
    description: "選填。由其他節點提供虛擬訊號引用，已包含 Type 與 Channel。"
  - name: "Type"
    type: "Text"
    description: "未連接 Signal 時，指定數位輸出或數位輸入。"
    defaultValue: "DO"
    options: "DO / DI"
  - name: "Channel"
    type: "Number"
    description: "未連接 Signal 時，指定 1 至 4096 的整數通道。"
    defaultValue: "1"
outputs:
  - name: "Action"
    type: "Action"
    description: "指定訊號確實改變時發出的 Action。"
  - name: "Signal"
    type: "Signal"
    description: "發生變化的訊號引用，可接至其他 Signal 節點。"
  - name: "Value"
    type: "Boolean"
    description: "變化後的值。"
  - name: "Time (s)"
    type: "Number"
    description: "事件在共用虛擬時間軸上的秒數。"
controls:
  - name: "Run Flow"
    type: "Button"
    description: "啟動訊號監聽。"
  - name: "Stop Flow"
    type: "Button"
    description: "取消此監聽流程。"
---

## 使用方式

設定要監聽的 DO 或 DI，完成 Graph 求值後使用 Run Flow 開始監聽，再啟動會產生訊號的 Workcell Flow。例如 Sensor 的 DI 2 變化後，將 Value 接到 Boolean Gate，依工件進入／離開感測區域分流。

只有實際值變化的 live 事件會觸發 Action。回看已記錄的時間會還原訊號，但歷史事件不會重新觸發動作。
