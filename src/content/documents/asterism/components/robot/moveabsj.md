---
title: "MoveAbsJ"
description: "以指定的關節姿態建立 MoveAbsJ 指令。"
groupId: robot
group: IK
groupOrder: 36
category: "Create"
order: 60
inputs:
  - name: "Joints"
    type: "Joints"
    description: "依機器人關節名稱指定的目標關節姿態。"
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

使用 Joint 建立目標關節值，再將 Joints 接入 MoveAbsJ。調整動作參數並把 Instruction 加入 Program。Calculate 會依指定的關節目標規劃關節路徑。

## 輸入限制

Joints 須包含可用的具名關節數值，並符合機器人的關節條件。動作參數須非負。

## 相關 Node

[Joint](joint.md)、[MoveJ](movej.md)、[Program](program.md)。
