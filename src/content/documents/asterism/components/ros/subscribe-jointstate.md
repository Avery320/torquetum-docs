---
title: "Subscribe JointState"
description: "訂閱 JointState 並輸出依名稱對應的關節姿態。"
groupId: ros
group: ROS2
groupOrder: 37
category: "Subscribe"
order: 190
inputs:
  - name: "Topic"
    type: "Text"
    description: "要接收 sensor_msgs/msg/JointState 的 ROS2 Topic 名稱。"
    defaultValue: "/joint_states"
outputs:
  - name: "Joints"
    type: "Joints"
    description: "由有效關節名稱與位置數值組成的姿態，依 ROS2 慣例使用 rad 或 m。"
controls:
  - name: "Subscribe"
    type: "Button"
    description: "開始接收指定資料，新的訊息會更新節點輸出。"
  - name: "Stop"
    type: "Button"
    description: "停止目前的訂閱並清除節點的接收結果。"
---

## 使用方式

在 Project 建立 ROS2 Bridge 連線。若 Graph 尚待求值，先使用 Run Asterism。輸入機器人使用的 JointState Topic，按 Subscribe。可把 Joints 接到 IK 的 Robot Preview 或 MoveAbsJ。需要套用姿態到 Project 模型時，可在 Robot Preview 按 Apply。

更換 Topic 或輸入參數後再次按 Subscribe，重新建立訂閱。按 Stop 可停止更新。右鍵選 Bake 可將對應 Topic 加入 Display。

## 輸入限制

訊息需包含對應的關節名稱與有效位置資料，供 IK 使用時須符合 Project 機器人的關節規格。

## 相關 Node

[Joint](../robot/joint.md)、[Robot Preview](../robot/robot-preview.md)。
