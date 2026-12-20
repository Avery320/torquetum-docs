---
title: "Frame"
description: "將 Project 中的 Plane 定義為具名稱與父座標的 Frame。"
groupId: robot
group: IK
groupOrder: 90
category: "Create"
order: 10
inputs:
  - name: "Plane"
    type: "Plane"
    description: "Frame 於 Project 的位置與三個座標軸方向，未連線時採用 World XY。"
  - name: "Frame ID"
    type: "Text"
    description: "新 Frame 的識別名稱。"
    defaultValue: "frame"
  - name: "Parent Frame"
    type: "Text"
    description: "父 Frame ID，未指定時採用 Project 參考座標，沒有設定則採用 world。"
    defaultValue: "空字串"
outputs:
  - name: "Frame"
    type: "Frame"
    description: "包含父子關係與相對姿態的 Frame，可接入 ROS2 的 Publish TFMessage。"
---

## 使用方式

先以 Plane 建立所需座標，再命名 Frame ID 與 Parent Frame。若父座標已存在於 Project，節點會以該父座標換算 Frame 的相對姿態。可從 Preview 檢查新座標的顯示方向。

## 輸入限制

Frame ID 與 Parent Frame 須為有效且不同的名稱。Project 已設定參考座標時，指定的 Parent Frame 必須可解析至 Project。

## 相關 Node

[Plane](../parameter/plane.md)、[Publish TFMessage](../ros/publish-tfmessage.md)。
