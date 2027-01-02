---
title: "Subscribe Topic"
description: "以名稱及標準 ROS2 訊息類型訂閱任意可接收的 Topic。"
groupId: ros
group: ROS2
groupOrder: 37
category: "Subscribe"
order: 200
inputs:
  - name: "Topic"
    type: "Text"
    description: "要接收 指定訊息類型 的 ROS2 Topic 名稱。"
    defaultValue: "空字串"
  - name: "Message Type"
    type: "Text"
    description: "標準 ROS2 訊息類型，格式為 package/msg/Type。"
    defaultValue: "空字串"
outputs:
  - name: "Message"
    type: "Value"
    description: "最新收到的原始 ROS2 訊息資料，可接入 Panel 檢視內容。"
controls:
  - name: "Subscribe"
    type: "Button"
    description: "開始接收指定資料，新的訊息會更新節點輸出。"
  - name: "Stop"
    type: "Button"
    description: "停止目前的訂閱並清除節點的接收結果。"
---

## 使用方式

在 Project 建立 ROS2 Bridge 連線。若 Graph 尚待求值，先使用 Run Asterism。指定 Topic 與 Message Type，例如 `/chatter` 和 `std_msgs/msg/String`，然後按 Subscribe。接入 Panel 可檢視收到的文字訊息欄位。

更換 Topic 或輸入參數後再次按 Subscribe，重新建立訂閱。按 Stop 可停止更新。右鍵選 Bake 可將對應 Topic 加入 Display。

## 輸入限制

Topic 與 Message Type 必須相符。若需要直接輸出帶座標轉換的幾何，請選用對應的專用 Subscribe 節點。

## 相關 Node

[Subscribe MarkerArray](subscribe-markerarray.md)、[Subscribe PoseStamped](subscribe-posestamped.md)。
