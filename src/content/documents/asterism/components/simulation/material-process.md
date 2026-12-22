---
title: "Material Process"
description: "以同一個製程定義選擇沿 TCP 路徑增加或移除材料。"
groupId: simulation
group: Workcell
groupOrder: 95
category: Process
order: 180
inputs:
  - name: "ID"
    type: "Text"
    description: "同一個 Workcell Run 中的唯一設備或製程識別。"
    defaultValue: "material-process"
  - name: "Mode"
    type: "Text"
    description: "選擇沉積材料（Add）或從 Stock 移除材料（Remove）。"
    defaultValue: "Add"
    options: "Add / Remove"
  - name: "TCP / Link"
    type: "Text"
    description: "使用的 Robot TCP 或 URDF Link 名稱。"
  - name: "Build / Stock Frame"
    type: "Text"
    description: "既有固定 Frame 的 ID。留空時使用 Project 座標系。"
  - name: "Stock Reference"
    type: "Object Reference"
    description: "Remove 模式所需的單一封閉 Stock。"
  - name: "Tool Profile"
    type: "Curve"
    description: "選填的刀具封閉截面曲線，位於局部 XY 平面。"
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

Material Process 的 Add 模式與 [Extruder](extruder.md) 使用相同製程，Remove 模式對應 [Cutter](cutter.md)。透過 Mode 選擇加工方式；Remove 模式須指定 Stock Reference，可選擇 Tool Profile。

透過 Enable Signal 控制掃掠區間，固定工具軸須平行於指定 Frame 的 Z 軸，啟用時的 TCP 運動方向須垂直工具軸。將 Process 接入 Playback、Register Device 或 Set Process State。
