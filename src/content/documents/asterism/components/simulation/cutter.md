---
title: "Cutter"
description: "沿 TCP 的加工路徑從指定封閉 Stock 中移除材料。"
groupId: simulation
group: Workcell
groupOrder: 95
category: Device
order: 150
inputs:
  - name: "ID"
    type: "Text"
    description: "同一個 Workcell Run 中的唯一設備或製程識別。"
    defaultValue: "cutter"
  - name: "TCP / Link"
    type: "Text"
    description: "使用的 Robot TCP 或 URDF Link 名稱。"
  - name: "Build / Stock Frame"
    type: "Text"
    description: "既有固定 Frame 的 ID。留空時使用 Project 座標系。"
  - name: "Stock Reference"
    type: "Object Reference"
    description: "移除材料時使用的單一封閉工件。"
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

將需加工的單一封閉 BRep 或 Mesh 接為 Stock Reference，指定固定 Stock Frame、TCP 與材料截面。Tool Profile 留空時使用 Width 和 Height 定義矩形截面，亦可接入局部 XY 平面的封閉曲線作為刀具截面。

將 Process 接到 IK Playback 的 Devices / Processes，透過虛擬訊號控制有效切削段。啟用區段要求固定工具軸垂直於運動方向，Stock 在該區段保持固定。使用 [Process Geometry](process-geometry.md) 取得加工後的剩餘 Stock。
