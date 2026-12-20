---
schemaVersion: 1
title: "PlanningScene"
nickname: "PlanningScene"
componentGuid: "760cf082-32b1-4528-95bb-07118fa4cad6"
plugin: "Semaphore"
groupId: "publish"
group: "Publish"
exposure: "secondary"
order: 15
description: "將 Rhino Mesh 從目前文件單位轉成 ROS meters，建立 MoveIt 2 moveit_msgs/msg/PlanningScene diff message。"
icon: "../../assets/icons/PlanningSceneComponent.png"
inputs:
  - name: "mesh"
    nickname: "mesh"
    type: "Mesh"
    access: "item"
    description: "要加入或移除的 MoveIt collision geometry，使用 Rhino 文件單位。"
    optional: true
  - name: "frame_id"
    nickname: "frame_id"
    type: "Text"
    access: "item"
    description: "ROS2 frame id。"
    optional: true
    defaultValue: "world"
  - name: "object_id"
    nickname: "object_id"
    type: "Text"
    access: "item"
    description: "MoveIt collision object id。"
    optional: true
    defaultValue: "gh_collision_object"
  - name: "operation"
    nickname: "operation"
    type: "Text"
    access: "item"
    description: "PlanningScene operation，支援 ADD 或 REMOVE。"
    optional: true
    defaultValue: "ADD"
  - name: "color"
    nickname: "color"
    type: "Color"
    access: "item"
    description: "Collision object 顯示顏色。"
    optional: true
    defaultValue: "rgba(255, 160, 60, 180)"
outputs:
  - name: "message"
    nickname: "message"
    type: "Text"
    access: "item"
    description: "ROS2 PlanningScene JSON message。"
  - name: "message_type"
    nickname: "message_type"
    type: "Text"
    access: "item"
    description: "固定為 moveit_msgs/msg/PlanningScene。"
  - name: "topic_default"
    nickname: "topic_default"
    type: "Text"
    access: "item"
    description: "預設 MoveIt PlanningScene topic：/planning_scene。"
  - name: "object_id"
    nickname: "object_id"
    type: "Text"
    access: "item"
    description: "Collision object id。"
  - name: "status"
    nickname: "status"
    type: "Text"
    access: "item"
    description: "元件執行狀態。"
---

## Robot

`primary` 放置 URDF sources，`secondary` 放置 Robot Visualizer，`tertiary` 放置 Joint Sliders。
