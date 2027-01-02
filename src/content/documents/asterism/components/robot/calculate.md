---
title: "Calculate"
description: "求解 OLP Program 並提供軌跡資料及求解狀態。"
groupId: robot
group: IK
groupOrder: 36
category: "Execute"
order: 100
inputs:
  - name: "Program"
    type: "OLP Program Tree"
    description: "已由 Program 節點組合的單一程式。"
  - name: "Settings"
    type: "OLP Settings Tree"
    description: "未接入 Program 時，選用的程式設定。"
  - name: "Instruction"
    type: "Instruction Tree"
    description: "動態輸入。可接入一個指令或一個有序的指令分支，依插槽由上至下排列。"
outputs:
  - name: "Program"
    type: "OLP Program"
    description: "目前要進行求解的 OLP Program。"
  - name: "Result"
    type: "OLP Result"
    description: "求解後的 OLP Result，供 Playback 與 Publish Path 使用。"
  - name: "Status"
    type: "Text"
    description: "求解狀態、時間及診斷資訊。"
controls:
  - name: "Run"
    type: "Button"
    description: "對目前的程式執行 OLP 求解。"
---

## 使用方式

接入 Program，或直接以 Settings 及依序排列的 Instruction 建立程式。若 Graph 尚待求值，使用工具列的 Run Asterism，完成後再按 Calculate 元件上的 Run 執行 OLP 求解。確認 Status 成功後，可透過 Playback 檢視軌跡，也可接入 Publish Path 將結果作為 ROS2 路徑發布。

## 輸入限制

須有機器人及至少一項有效指令。當 Program 已連線時，以其內容為準。重開 Graph 或改變程式後應重新執行 Calculate 的 Run，才能取得相符的新軌跡。

## 相關 Node

[Program](program.md)、[Playback](playback.md)、[Publish Path](../ros/publish-path.md)。
