---
title: "DO"
description: "建立控制器數位輸出的設定指令。"
groupId: robot
group: IK
groupOrder: 36
category: "Create"
order: 80
inputs:
  - name: "Output Channel"
    type: "Number"
    description: "數位輸出通道編號，1 至 4096 的整數。"
    defaultValue: "1"
  - name: "Output Value"
    type: "Boolean"
    description: "要設定的數位輸出狀態，true 或 false。"
    defaultValue: "true"
outputs:
  - name: "Instruction"
    type: "Instruction"
    description: "建立的 OLP 指令，可連接 Program 或 Calculate 的 Instruction 輸入。"
---

## 使用方式

依控制器的數位輸出配置指定 Output Channel 與 Output Value，將 DO 排入離線程式。可在動作之間插入 DO 與 WAIT，表達工具或周邊設備的操作順序。

在 Workcell 播放時，DO 指令於對應程序時間更新虛擬 DO。可使用同一通道控制 Gripper、Conveyor、Extruder 或 Cutter。

## 輸入限制

DO 節點建立 OLP 指令，節點求值本身不會直接切換實體設備的輸出。

## 相關 Node

[WAIT](wait.md)、[Program](program.md)、[Set Signal](../simulation/set-signal.md)、[Gripper](../simulation/gripper.md)。
