---
title: "Playback"
description: "播放已求解的 OLP 軌跡與 Workcell 設備，並與 Asterism Flow 及 Project 時間軸同步。"
groupId: robot
group: IK
groupOrder: 36
category: "Execute"
order: 120
inputs:
  - name: "In"
    type: "Action"
    description: "接收 Flow 的執行訊號，啟動已求解的 Program。"
  - name: "Result"
    type: "OLP Result"
    description: "Calculate 成功完成後的 OLP Result。"
  - name: "Speed"
    type: "Number"
    description: "播放倍率，開始播放時須大於 0，例如 2 為兩倍速度。"
    defaultValue: "1"
  - name: "Devices / Processes"
    type: "Device / Process List"
    description: "選填。接入 Workcell 的設備及材料製程定義，可連接多個輸入，同一 Run 會依 ID 管理設備。"
outputs:
  - name: "Result"
    type: "OLP Result"
    description: "傳遞輸入的 OLP Result。"
  - name: "Done"
    type: "Action"
    description: "透過 In 啟動的程序及對應模擬事件完成時發出。"
  - name: "Error"
    type: "Action"
    description: "透過 Flow 執行失敗時發出。"
  - name: "Message"
    type: "Text"
    description: "發生錯誤時的訊息。"
controls:
  - name: "Play"
    type: "Button"
    description: "開始或繼續播放，使用指定倍率。"
  - name: "Pause"
    type: "Button"
    description: "暫停播放並保留當前時間。"
  - name: "Stop"
    type: "Button"
    description: "停止播放，重設播放時間並清除 Workcell 暫態執行狀態。"
  - name: "Playback Time"
    type: "Slider"
    description: "沿 Project Playback 共用時間軸檢視指定時間。"
---

## 使用方式

從 Calculate 連接已完成求解的 Result，使用 Play 啟動 Project 的 OLP 播放。重新開啟專案後，先完成 Graph 求值及 Calculate 元件的 Run。若有 [Gripper](../simulation/gripper.md)、[Extruder](../simulation/extruder.md) 或其他 Workcell 定義，將 Device／Process 輸出接到 Devices / Processes，即可同時播放機器人及虛擬設備。

若使用 Flow，將 Start 的 Action 接到 In，並將 Done 接至下一個 Action 或另一次 Playback。多段程序依序共享同一 Workcell Run 的工件、訊號及時間。使用 Pause、Playback Time 或 OLP Playback 面板檢視既有時間點的機器人與製程狀態。

## 輸入限制

須使用仍有效且完成求解的 Result，程式修改後需重新 Calculate。同一 Project 共用 OLP 播放時鐘，暫停期間虛擬時間停止。回看已記錄的時間時須先播放至最新記錄位置，才能執行新的 Workcell Action。

## 相關 Node

[Calculate](calculate.md)、[Robot Preview](robot-preview.md)、[Register Device](../simulation/register-device.md)、[Process Geometry](../simulation/process-geometry.md)。
