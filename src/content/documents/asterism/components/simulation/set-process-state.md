---
title: "Set Process State"
description: "透過 Flow Action 啟用或停用指定材料製程。"
groupId: simulation
group: Workcell
groupOrder: 95
category: Process
order: 190
inputs:
  - name: "In"
    type: "Action"
    description: "接收 Flow 的執行訊號。"
  - name: "Process"
    type: "Process"
    description: "連接 Extruder、Cutter 或 Material Process 的定義，亦可指定已註冊的製程 ID。"
  - name: "Enabled"
    type: "Boolean"
    description: "設定製程啟用狀態。"
    defaultValue: "true"
outputs:
  - name: "Done"
    type: "Action"
    description: "動作成功完成後觸發。"
  - name: "Error"
    type: "Action"
    description: "動作失敗時觸發，可用於錯誤處理。"
  - name: "State"
    type: "Boolean"
    description: "動作成功後的啟用狀態。"
  - name: "Message"
    type: "Text"
    description: "發生錯誤時的訊息。"
---

## 使用方式

接入 Extruder、Cutter 或 Material Process 的 Process 定義。觸發 In 後，節點會註冊尚未註冊的定義並設定其 Enable Signal。若輸入的是文字 ID，該製程須已註冊。

例如先將 Enabled 設為 true，再啟動 IK Playback，完成指定程序後將 Enabled 設為 false。這項動作使用與 OLP DO 相同的虛擬訊號系統。
