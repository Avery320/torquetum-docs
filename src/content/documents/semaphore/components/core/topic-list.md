---
schemaVersion: 1
title: "Topic List"
nickname: "topic_list"
componentGuid: "64442fd1-f8a4-4be1-8a4b-81cb61bd3de1"
plugin: "Semaphore"
groupId: "core"
group: "Core"
exposure: "secondary"
order: 1
description: "依 bridge input 讀取目前 ROS2 topic 名稱，並使用 filter 進行不分大小寫的文字篩選。此元件不會自行建立 WebSocket session。"
icon: "../../assets/icons/TopicList.png"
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
  - name: "filter"
    nickname: "filter"
    type: "Text"
    access: "item"
    description: "Topic name 篩選文字，不分大小寫。"
    optional: true
  - name: "refresh"
    nickname: "refresh"
    type: "Boolean"
    access: "item"
    description: "上升緣觸發 topic list 更新。"
    optional: true
    defaultValue: "false"
outputs:
  - name: "topics"
    nickname: "topics"
    type: "Text"
    access: "list"
    description: "篩選後的 ROS2 topic names。未提供 filter 時輸出完整 topic list。"
---
