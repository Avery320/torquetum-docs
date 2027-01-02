---
title: "Publish PoseArray"
description: "將多個 Plane 依序發布為 ROS2 PoseArray。"
groupId: ros
group: ROS2
groupOrder: 37
category: "Publish"
order: 60
inputs:
  - name: "Plane"
    type: "Plane Tree"
    description: "一組 Plane Data Tree，依資料順序轉換為位置與方向。"
  - name: "Topic"
    type: "Text"
    description: "發布 geometry_msgs/msg/PoseArray 的 ROS2 Topic 名稱。"
    defaultValue: "/poses"
  - name: "Frame"
    type: "Text"
    description: "訊息使用的 ROS Frame ID，留空時使用目前 Project 的參考 Frame。"
    defaultValue: "空字串"
  - name: "Durability"
    type: "Text"
    description: "Transient Local 供相容的後加入訂閱者取得發布者保留的資料，Volatile 只提供發布期間的新資料。"
    defaultValue: "Transient Local"
    options: "Transient Local / Volatile。接線值為 transient_local / volatile。"
  - name: "Reliability"
    type: "Text"
    description: "Reliable 嘗試可靠傳遞資料，Best Effort 允許在傳遞中遺失資料。"
    defaultValue: "Reliable"
    options: "Reliable / Best Effort。接線值為 reliable / best_effort。"
  - name: "History"
    type: "Text"
    description: "Keep Last 保留最近的訊息，Keep All 依可用資源保留歷史訊息。"
    defaultValue: "Keep Last"
    options: "Keep Last / Keep All。接線值為 keep_last / keep_all。"
  - name: "Depth"
    type: "Number"
    description: "Keep Last 保留的訊息數，必須為正整數。Keep All 時此欄位不影響歷史深度。"
    defaultValue: "1"
controls:
  - name: "Publish"
    type: "Button"
    description: "讀取目前接入的資料並開始或更新此節點的發布。"
  - name: "Stop"
    type: "Button"
    description: "停止此節點的發布並釋放其來源。"
---

## 使用方式

在 Project 建立 ROS2 Bridge 連線。若 Graph 尚待求值，先使用 Run Asterism。將一組 Plane 接入，例如沿路徑建立的座標方向，指定 Topic 與 Frame 並按 Publish。各 Plane 轉成同一參考 Frame 中的 Pose。

修改輸入後再次按 Publish，更新發布內容。右鍵選 Bake 可將對應的 Topic 加入 Display，以同一 ROS 連線檢視訂閱結果。按 Stop 釋放此節點所發布的來源。

## 輸入限制

須有至少一個有效 Plane。空間資料須有明確的參考座標。如果 Project 已有參考 Frame，指定的 ROS Frame 必須能透過座標關係解析。發布者與訂閱者需使用相容的 QoS。

## 相關 Node

[Subscribe PoseArray](subscribe-posearray.md)、[Publish Path](publish-path.md)。
