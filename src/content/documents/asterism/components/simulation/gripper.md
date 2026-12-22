---
title: "Gripper"
description: "建立由虛擬 Close DO 與 Holding DI 控制的夾爪設備定義。"
groupId: simulation
group: Workcell
groupOrder: 95
category: Device
order: 120
inputs:
  - name: "ID"
    type: "Text"
    description: "同一個 Workcell Run 中的唯一設備或製程識別。"
    defaultValue: "gripper"
  - name: "TCP / Link"
    type: "Text"
    description: "使用的 Robot TCP 或 URDF Link 名稱。"
  - name: "Object Reference"
    type: "Object Reference"
    description: "要操作的 Station Workspace 工件引用，可包含多個物件 ID。"
  - name: "Close DO"
    type: "Number"
    description: "模擬夾爪閉合的 DO 通道，1 至 4096。"
    defaultValue: "1"
  - name: "Holding DI"
    type: "Number"
    description: "回傳抓取／釋放狀態的 DI 通道，1 至 4096。"
    defaultValue: "1"
outputs:
  - name: "Device"
    type: "Device"
    description: "設備定義，可連接 Register Device 或 IK Playback 的 Devices / Processes。"
---

## 使用方式

先指定要搬運的工件、Robot TCP／Link 及訊號通道。將 Device 接入 IK 的 [Playback](../robot/playback.md)，或先以 [Register Device](register-device.md) 註冊。

在 OLP 的取物指令後設定 Close DO 為 true，指定工件會保持當前位姿附著於 TCP，Holding DI 同步設為 true。在放置指令後將 DO 設為 false，解除附著並更新 Holding DI。工件由設定的引用決定，抓取時須先安排機器人至正確取放位姿。
