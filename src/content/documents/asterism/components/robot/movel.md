---
title: "MoveL"
description: "由目標 Plane 建立 TCP 直線移動（MoveL）指令。"
groupId: robot
group: IK
groupOrder: 36
category: "Create"
order: 50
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
    defaultValue: "0"
  - name: "Step Size"
    type: "Number"
    description: "直線運動的取樣間距，依 Project 長度單位設定，須非負。"
    defaultValue: "0.01"
outputs:
  - name: "Instruction"
    type: "Instruction"
    description: "建立的 OLP 指令，可連接 Program 或 Calculate 的 Instruction 輸入。"
---

## 使用方式

提供目標 TCP Plane，將 MoveL 排在前一個動作後。調整速度及 Step Size 或 Segments，透過 Calculate 求取由目前姿態至目標姿態的直線 TCP 軌跡。

## 輸入限制

動作參數須非負，Segments 為整數。目標點及中間取樣姿態均須能由機器人求解。

## 相關 Node

[MoveJ](movej.md)、[Program](program.md)、[Calculate](calculate.md)。
