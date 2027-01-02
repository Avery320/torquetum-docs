---
title: "Apply Planning Scene"
description: "使用標準 MoveIt Service 將碰撞幾何加入規劃場景或移除自身物件。"
groupId: ros
group: ROS2
groupOrder: 37
category: "Service"
order: 220
inputs:
  - name: "Geometry"
    type: "Geometry Tree"
    description: "要加入 MoveIt 世界場景的可轉換碰撞幾何 Data Tree。"
  - name: "Service"
    type: "Text"
    description: "MoveIt ApplyPlanningScene Service 名稱。"
    defaultValue: "/apply_planning_scene"
  - name: "Frame"
    type: "Text"
    description: "碰撞幾何的 ROS 參考 Frame，留空沿用 Project 參考。"
    defaultValue: "空字串"
controls:
  - name: "Apply"
    type: "Button"
    description: "送出場景變更請求，加入或更新本節點的碰撞物件。"
  - name: "Remove"
    type: "Button"
    description: "透過 MoveIt Service 移除本節點管理的世界碰撞物件。"
---

## 使用方式

先將 Bridge 連到具有規劃場景 Service 的 MoveIt 系統。接入工件或治具等幾何，設定 Service 與 Frame。若 Graph 尚待求值，使用 Run Asterism，完成後按 Apply 將目前資料送入 MoveIt。可用 Subscribe PlanningScene 檢查場景中的結果。需要移除本節點的物件時按 Remove。

## 輸入限制

碰撞物件須為可轉換的實體形狀或三角 Mesh，使用的 Frame 須能和 Project 對齊。物件若已附掛於機器人，移除前需先在 MoveIt 解除附掛。

## 相關 Node

[Publish PlanningScene](publish-planningscene.md)、[Subscribe PlanningScene](subscribe-planningscene.md)。
