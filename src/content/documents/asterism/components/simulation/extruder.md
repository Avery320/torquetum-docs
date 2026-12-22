---
title: "Extruder"
description: "依機器人 TCP 路徑及啟用訊號建立固定軸材料沉積製程。"
groupId: simulation
group: Workcell
groupOrder: 95
category: Device
order: 140
inputs:
  - name: "ID"
    type: "Text"
    description: "同一個 Workcell Run 中的唯一設備或製程識別。"
    defaultValue: "extruder"
  - name: "TCP / Link"
    type: "Text"
    description: "使用的 Robot TCP 或 URDF Link 名稱。"
  - name: "Build / Stock Frame"
    type: "Text"
    description: "既有固定 Frame 的 ID。留空時使用 Project 座標系。"
  - name: "Width"
    type: "Number"
    description: "截面寬度，須大於零，依 Project 長度單位輸入。"
    defaultValue: "0.01 m"
  - name: "Height"
    type: "Number"
    description: "截面高度，須大於零，依 Project 長度單位輸入。"
    defaultValue: "0.002 m"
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
  - name: "Process"
    type: "Process"
    description: "製程定義，可連接 Register Device、IK Playback、Set Process State 或 Process Geometry。"
---

## 使用方式

準備列印路徑與固定 Build Frame，TCP 的 Z 軸須與 Build Frame Z 軸平行或反向，啟用區段的移動方向須垂直於該軸。將 Process 接到 IK Playback 的 Devices / Processes。透過 OLP DO 或 Set Process State 控制擠出開始及結束。

按層移動時先關閉擠出，再抵達下一層。材料沿啟用區間形成矩形截面掃掠的幾何，完成後可使用 [Process Geometry](process-geometry.md) 取得結果並 Bake。
