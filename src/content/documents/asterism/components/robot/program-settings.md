---
title: "Program Settings"
description: "設定 OLP 程式的名稱、參考座標、工具與起終點關節姿態。"
groupId: robot
group: IK
groupOrder: 90
category: "Create"
order: 30
inputs:
  - name: "Program Name"
    type: "Text"
    description: "離線程式的名稱。"
    defaultValue: "NodeProgram"
  - name: "Reference Frame"
    type: "Text"
    description: "程式使用的 Project 參考 Frame。"
    defaultValue: "Project Root"
  - name: "Tool Frame"
    type: "Text"
    description: "程式預設的工具中心點（TCP）。"
    defaultValue: "Active Tool Frame"
  - name: "Controller Base"
    type: "Text"
    description: "匯出程式所使用的控制器 Base 名稱或編號。"
    defaultValue: "空字串"
  - name: "Controller Tool"
    type: "Text"
    description: "匯出程式所使用的控制器 Tool 名稱或編號。"
    defaultValue: "空字串"
  - name: "Start Joints"
    type: "Joints"
    description: "選用。求解的初始關節姿態。"
  - name: "End Joints"
    type: "Joints"
    description: "選用。指定程式的結束關節姿態。"
outputs:
  - name: "Settings"
    type: "OLP Settings"
    description: "可供 Program 或 Calculate 使用的程式設定。"
controls:
  - name: "Robot Settings"
    type: "Button"
    description: "開啟 Project 的機器人設定。"
---

## 使用方式

依照機器人與工具設定選取 Reference Frame 和 Tool Frame，輸入程式名稱。若需要指定起始、結束姿態，可接入 Joint。需要匯出時，設定與控制器實際座標一致的 Base 和 Tool。將 Settings 接到 Program 或 Calculate。

## 輸入限制

參考 Frame、工具與關節姿態須符合 Project 所載入的機器人。控制器 Base／Tool 的識別值需符合選用的匯出格式。

## 相關 Node

[Joint](joint.md)、[Program](program.md)、[Calculate](calculate.md)。
