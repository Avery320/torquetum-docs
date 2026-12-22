---
title: "Conveyor"
description: "透過虛擬訊號控制指定工件沿曲線持續移動。"
groupId: simulation
group: Workcell
groupOrder: 95
category: Device
order: 160
inputs:
  - name: "ID"
    type: "Text"
    description: "同一個 Workcell Run 中的唯一設備或製程識別。"
    defaultValue: "conveyor"
  - name: "Path Curve"
    type: "Curve"
    description: "單一具有有效長度的輸送路徑。"
  - name: "Object Reference"
    type: "Object Reference"
    description: "要操作的 Station Workspace 工件引用，可包含多個物件 ID。"
  - name: "Speed / s"
    type: "Number"
    description: "每虛擬秒移動的距離，須大於零，依 Project 長度單位輸入。"
    defaultValue: "0.1 m/s"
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
  - name: "Device"
    type: "Device"
    description: "設備定義，可連接 Register Device 或 IK Playback 的 Devices / Processes。"
---

## 使用方式

建立輸送帶 Path Curve 並將工件放在所需的起始位置，透過 Register Device 註冊 Conveyor。Enable Signal 為 true 時，工件沿路徑取樣的位移前進，保留初始相對偏移及方向。關閉訊號會暫停輸送，重新啟用繼續剩餘路程，抵達路徑終點後停止。

工件開始輸送前須解除附著。可搭配 [Sensor](sensor.md) 與 Wait Signal 偵測抵達取物區域。
