---
title: "Sensor"
description: "偵測指定工件原點是否進入固定封閉區域，輸出虛擬 DI。"
groupId: simulation
group: Workcell
groupOrder: 95
category: Device
order: 170
inputs:
  - name: "ID"
    type: "Text"
    description: "同一個 Workcell Run 中的唯一設備或製程識別。"
    defaultValue: "sensor"
  - name: "Region"
    type: "BRep / Mesh"
    description: "固定、封閉且可進行內外判斷的感測區域幾何。"
  - name: "Object Reference"
    type: "Object Reference"
    description: "要操作的 Station Workspace 工件引用，可包含多個物件 ID。"
  - name: "Output DI"
    type: "Number"
    description: "感測結果寫入的虛擬 DI 通道，1 至 4096。"
    defaultValue: "1"
outputs:
  - name: "Device"
    type: "Device"
    description: "設備定義，可連接 Register Device 或 IK Playback 的 Devices / Processes。"
---

## 使用方式

使用封閉實體建立感測區域，接入要監測的工件引用。註冊後，任一引用工件的原點位於區域內時，Output DI 為 true。所有工件離開時為 false。

感測以工件原點的位置及模擬取樣（約 0.05 秒）判斷。可透過 On Signal Changed 或 Wait Signal 連接後續設備動作，並依運動速度與區域尺寸安排感測區域。
