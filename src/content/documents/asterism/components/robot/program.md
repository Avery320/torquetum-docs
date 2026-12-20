---
title: "Program"
description: "組合程式設定及依序執行的離線指令。"
groupId: robot
group: IK
groupOrder: 90
category: "Create"
order: 90
inputs:
  - name: "Settings"
    type: "OLP Settings Tree"
    description: "選用。接入一份 Program Settings，未連線時使用預設設定。"
  - name: "Instruction"
    type: "Instruction Tree"
    description: "動態輸入。可接入一個指令或一個有序的指令分支，依插槽由上至下排列。"
outputs:
  - name: "Program"
    type: "OLP Program"
    description: "包含設定與有序指令的完整 OLP Program。"
---

## 使用方式

將 Program Settings 接入，再將 MoveJ、MoveL、MoveAbsJ、WAIT 或 DO 的 Instruction 按執行順序接到動態輸入。接上尾端插槽時可繼續新增指令。將 Program 接到 Calculate，或透過 Bake 建立 Project 的 OLP 程式。

## 輸入限制

Settings 最多一筆資料。每個 Instruction 輸入最多有一個含資料的分支，分支內保持指令順序，再依輸入插槽順序組合。

## 相關 Node

[Program Settings](program-settings.md)、[Calculate](calculate.md)。
