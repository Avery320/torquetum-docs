---
title: "Joint"
description: "依 Project 機器人模型的關節名稱建立一組關節姿態。"
groupId: robot
group: IK
groupOrder: 36
category: "Create"
order: 20
outputs:
  - name: "Joints"
    type: "Joints"
    description: "以關節名稱對應數值的姿態資料，旋轉關節以 rad、直線關節以 m 表示。"
controls:
  - name: "Capture Current Pose"
    type: "Button"
    description: "將目前機器人關節姿態填入對應的輸入欄位。"
---

## 使用方式

在載入機器人後，節點會依模型建立各關節的數值輸入。旋轉關節欄位以 `關節名稱 (°)` 顯示，直線關節以 `關節名稱 (length)` 顯示並依 Project 長度單位輸入，初始數值為 0。

可手動設定各軸，或按 Capture Current Pose 擷取 Project 機器人當前的關節值。將 Joints 接到 MoveAbsJ、Robot Preview 或 Program Settings。

## 輸入限制

需有對應的機器人關節名稱與有限數值。Joint 的輸出為姿態資料，可供其他節點使用。

## 相關 Node

[MoveAbsJ](moveabsj.md)、[Robot Preview](robot-preview.md)、[Subscribe JointState](../ros/subscribe-jointstate.md)。
