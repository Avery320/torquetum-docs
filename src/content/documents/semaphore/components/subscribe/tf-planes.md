---
schemaVersion: 1
title: "TF Planes"
nickname: "tf_planes"
componentGuid: "12fe7863-cea3-4e92-a8b2-7927028ca796"
plugin: "Semaphore"
groupId: "subscribe"
group: "Subscribe"
exposure: "primary"
order: 4
description: "依 bridge input 訂閱固定的 ROS2 /tf topic，將 tf2_msgs/msg/TFMessage 的 frame 父子關係合成為 Rhino Plane。每個 child frame 保留最新的 transform，planes 與 frame_names 使用相同的 Grasshopper Tree path 表達層級。ROS translation 由 meters 轉換為目前 Rhino 文件單位；目前不訂閱 /tf_static。"
icon: "../../assets/icons/TfPlanes.png"
inputs:
  - name: "bridge"
    nickname: "bridge"
    type: "Text"
    access: "item"
    description: "Bridge type，支援 foxglove_bridge、rosbridge。"
    optional: true
    defaultValue: "foxglove_bridge"
  - name: "url"
    nickname: "url"
    type: "Text"
    access: "item"
    description: "用於查找及驗證目前文件 bridge session 的 WebSocket URL。"
    optional: true
  - name: "subscribe"
    nickname: "subscribe"
    type: "Boolean"
    access: "item"
    description: "是否啟用 /tf subscription。"
    optional: true
    defaultValue: "false"
outputs:
  - name: "planes"
    nickname: "planes"
    type: "Plane"
    access: "tree"
    description: "依 TF 父子層級排列的 Rhino planes。Root frame 使用 World XY Plane。"
  - name: "frame_names"
    nickname: "frame_names"
    type: "Text"
    access: "tree"
    description: "與 planes 使用相同 Tree path 的 ROS2 frame names。"
  - name: "message"
    nickname: "message"
    type: "Text"
    access: "item"
    description: "訂閱與 TF 轉換狀態。"
---

## Publish

`primary` 放置實際發布元件，`secondary` 放置 ROS message builders。
