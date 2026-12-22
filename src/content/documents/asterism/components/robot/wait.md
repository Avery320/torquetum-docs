---
title: "WAIT"
description: "在離線程式的指定位置加入等待指令。"
groupId: robot
group: IK
groupOrder: 36
category: "Create"
order: 70
inputs:
  - name: "Wait Seconds"
    type: "Number"
    description: "等待秒數，須為非負值。"
    defaultValue: "1"
outputs:
  - name: "Instruction"
    type: "Instruction"
    description: "建立的 OLP 指令，可連接 Program 或 Calculate 的 Instruction 輸入。"
---

## 使用方式

設定 Wait Seconds，將 WAIT 的 Instruction 接到 Program 中希望等待的位置。例如在到達工作點的 MoveL 之後加入 1 秒等待，再接續下一個動作。

## 相關 Node

[Program](program.md)、[DO](do.md)。
