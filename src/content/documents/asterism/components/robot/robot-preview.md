---
title: "Robot Preview"
description: "將單一關節姿態或移動指令套用到 Project 的機器人模型。"
groupId: robot
group: IK
groupOrder: 36
category: "Execute"
order: 110
inputs:
  - name: "Joints"
    type: "Joints"
    description: "要預覽的關節姿態。"
  - name: "Instruction"
    type: "Instruction"
    description: "要預覽的 MoveJ、MoveL 或 MoveAbsJ 指令。"
  - name: "Settings"
    type: "OLP Settings"
    description: "選用。移動指令未指定 TCP 時，使用此程式設定的工具。"
outputs:
  - name: "Pose"
    type: "Value"
    description: "目前選定的關節姿態或可預覽的移動目標資料。"
controls:
  - name: "Apply"
    type: "Button"
    description: "將目前的姿態套用到 Project 機器人模型。"
---

## 使用方式

接入 Joint 或一個移動指令，完成 Graph 求值後按 Apply 讓 Workspace 的機器人模型前往相應姿態。也可以把 Subscribe JointState 所收到的關節姿態接到 Joints。

## 輸入限制

Joints 與 Instruction 擇一接入。WAIT、DO 不包含待預覽的姿態。能否套用移動目標取決於機器人的可達性。

## 相關 Node

[Joint](joint.md)、[Calculate](calculate.md)、[Playback](playback.md)。
