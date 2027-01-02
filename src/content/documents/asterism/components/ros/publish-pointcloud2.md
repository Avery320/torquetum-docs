---
title: "Publish PointCloud2"
description: "將 Point 資料發布為 ROS2 的 XYZ 點雲。"
groupId: ros
group: ROS2
groupOrder: 37
category: "Publish"
order: 30
inputs:
  - name: "Point"
    type: "Point Tree"
    description: "Point Data Tree，可包含多個點，發送時依訊息 Frame 表示各點座標。"
  - name: "Topic"
    type: "Text"
    description: "發布 sensor_msgs/msg/PointCloud2 的 ROS2 Topic 名稱。"
    defaultValue: "/points"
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

在 Project 建立 ROS2 Bridge 連線。若 Graph 尚待求值，先使用 Run Asterism。可從 Construct Point、Divide Curve 或曲面取樣取得點資料，接入 Point，再設定 Topic 與 Frame 後按 Publish。輸出訊息為 XYZ 點雲，使用公尺座標。

修改輸入後再次按 Publish，更新發布內容。右鍵選 Bake 可將對應的 Topic 加入 Display，以同一 ROS 連線檢視訂閱結果。按 Stop 釋放此節點所發布的來源。

## 輸入限制

輸入須為 Point 資料，至少一點。空間資料須有明確的參考座標。如果 Project 已有參考 Frame，指定的 ROS Frame 必須能透過座標關係解析。發布者與訂閱者需使用相容的 QoS。

## 相關 Node

[Subscribe PointCloud2](subscribe-pointcloud2.md)、[Publish PointStamped](publish-pointstamped.md)。
