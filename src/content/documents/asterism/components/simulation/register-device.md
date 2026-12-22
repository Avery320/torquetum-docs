---
title: "Register Device"
description: "在目前 Workcell Run 註冊一個或多個設備及製程。"
groupId: simulation
group: Workcell
groupOrder: 95
category: Device
order: 130
inputs:
  - name: "In"
    type: "Action"
    description: "接收 Flow 的執行訊號。"
  - name: "Devices"
    type: "Device List"
    description: "可連接 Gripper、Conveyor、Sensor 或 Material Process 等定義，支援多個輸入。"
outputs:
  - name: "Done"
    type: "Action"
    description: "動作成功完成後觸發。"
  - name: "Error"
    type: "Action"
    description: "動作失敗時觸發，可用於錯誤處理。"
  - name: "Message"
    type: "Text"
    description: "發生錯誤時的訊息。"
---

## 使用方式

將設備定義接到 Devices，從 Flow 的 Start 或 Trigger 接入 In。註冊完成的 Done 可連至 Set Signal 或其他動作。適合在播放 Robot Program 前建立 Conveyor、Sensor、Gripper 或 Material Process，也可建立純設備流程。

相同 ID 及相同定義可以重複註冊。若同一 Run 中已使用該 ID 定義另一個設備，系統會回報錯誤。用 Stop 結束目前 Run 後再變更設備配置。
