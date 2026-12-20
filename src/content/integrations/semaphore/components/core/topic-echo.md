---
schemaVersion: 1
title: "Topic Echo"
nickname: "topic_echo"
componentGuid: "c5680be1-2e44-497e-8f0b-19567dd681f5"
plugin: "Semaphore"
groupId: "core"
group: "Core"
exposure: "secondary"
order: 2
description: "依 bridge input 訂閱 ROS2 topic，並持續輸出最新一筆 JSON message。rosbridge 直接輸出 JSON message；Foxglove bridge 會依 channel encoding 讀取 JSON，或使用 ros2msg / ros2idl schema 解碼 CDR message。此元件不會自行建立 WebSocket session。"
icon: "../../assets/icons/TopicEcho.png"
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
  - name: "topic"
    nickname: "topic"
    type: "Text"
    access: "item"
    description: "要訂閱的 ROS2 topic name。"
    optional: true
  - name: "subscribe"
    nickname: "subscribe"
    type: "Boolean"
    access: "item"
    description: "是否啟用 topic subscription。"
    optional: true
    defaultValue: "false"
  - name: "once"
    nickname: "once"
    type: "Boolean"
    access: "item"
    description: "接收第一筆 message 後停止訂閱。"
    optional: true
    defaultValue: "false"
  - name: "throttle_ms"
    nickname: "throttle_ms"
    type: "Integer"
    access: "item"
    description: "Grasshopper output 更新的最小間隔，單位為毫秒。"
    optional: true
    defaultValue: "100"
outputs:
  - name: "payload"
    nickname: "payload"
    type: "Text"
    access: "item"
    description: "最新一筆解碼後的 ROS2 JSON message。"
  - name: "count"
    nickname: "count"
    type: "Integer"
    access: "item"
    description: "目前 subscription 已接收的 message 數量。"
  - name: "message"
    nickname: "message"
    type: "Text"
    access: "item"
    description: "訂閱與接收狀態。"
---

## Subscribe

`primary` 放置狀態與座標訂閱，`secondary` 放置 Marker 顯示資料，`tertiary` 放置空間感測與地圖，`quarternary` 放置 Image。
