---
title: "MoveJ"
description: "由目標 Plane 建立關節移動（MoveJ）指令。"
groupId: robot
group: IK
groupOrder: 90
category: "Create"
order: 40
inputs:
  - name: "Plane"
    type: "Plane"
    description: "目標 TCP 的 Project 位置與方向。"
  - name: "Tool Frame"
    type: "Text"
    description: "此動作使用的 TCP，未指定時使用 Program 的 TCP。"
    defaultValue: "Use Program TCP"
  - name: "Configuration"
    type: "Text"
    description: "指定機器人組態，Auto 由求解程序選擇。"
    defaultValue: "Auto"
    options: "Auto / none / shoulder / elbow / shoulder+elbow / wrist / shoulder+wrist / elbow+wrist / shoulder+elbow+wrist。接線值為 空字串 / none / shoulder / elbow / shoulder+elbow / wrist / shoulder+wrist / elbow+wrist / shoulder+elbow+wrist。"
  - name: "Speed (mm/s)"
    type: "Number"
    description: "指定的移動速度，以 mm/s 表示，0 表示使用程式求解的預設設定。"
    defaultValue: "0"
  - name: "Rotation Speed (rad/s)"
    type: "Number"
    description: "指定的旋轉速度，以 rad/s 表示，0 表示使用預設設定。"
    defaultValue: "0"
  - name: "Time (s)"
    type: "Number"
    description: "選用的固定移動時間，單位秒，0 表示未指定。"
    defaultValue: "0"
  - name: "Zone (mm)"
    type: "Number"
    description: "目標點的 Zone 參數，以 mm 表示，0 表示未設定過渡距離。"
    defaultValue: "0"
  - name: "Segments"
    type: "Number"
    description: "軌跡求解時指定的分段數，非負整數。"
    defaultValue: "20"
outputs:
  - name: "Instruction"
    type: "Instruction"
    description: "建立的 OLP 指令，可連接 Program 或 Calculate 的 Instruction 輸入。"
---

## 使用方式

以 Plane 表達 TCP 目標位置和方向，設定工具、組態及動作參數，將 Instruction 接到 Program。求解時依機器人可達的關節姿態建立關節空間路徑。

## 輸入限制

動作參數須非負，Segments 為整數。目標姿態必須能由 Project 機器人求解，節點建立的是離線指令，可經 Calculate 求得軌跡。

## 相關 Node

[MoveL](movel.md)、[Program](program.md)、[Calculate](calculate.md)。
