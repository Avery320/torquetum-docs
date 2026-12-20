---
title: "Playback"
description: "控制 Project 機器人播放已求解的 OLP 軌跡。"
groupId: robot
group: IK
groupOrder: 90
category: "Execute"
order: 120
inputs:
  - name: "Result"
    type: "OLP Result"
    description: "Calculate 成功完成後的 OLP Result。"
  - name: "Speed"
    type: "Number"
    description: "播放倍率，開始播放時須大於 0，例如 2 為兩倍速度。"
    defaultValue: "1"
outputs:
  - name: "Result"
    type: "OLP Result"
    description: "傳遞輸入的 OLP Result。"
controls:
  - name: "Play"
    type: "Button"
    description: "開始或繼續播放，使用指定倍率。"
  - name: "Pause"
    type: "Button"
    description: "暫停播放並保留當前時間。"
  - name: "Stop"
    type: "Button"
    description: "停止播放並重設播放時間。"
  - name: "Playback Time"
    type: "Slider"
    description: "在結果的 0 秒至總時長間尋找指定時間。"
---

## 使用方式

從 Calculate 連接 Result，按 Play 啟動 Project 的 OLP 播放。可在 Workspace 中觀察機器人姿態，使用 Pause 暫停、Stop 停止，或拖曳 Playback Time 檢視指定時間的姿態。

## 輸入限制

須使用仍有效的求解結果，程式修改後需重新 Calculate。播放作用於 Project 的共享 OLP 播放狀態。

## 相關 Node

[Calculate](calculate.md)、[Robot Preview](robot-preview.md)。
