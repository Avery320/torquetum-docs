---
title: "Publish PointStamped"
description: "將單一 Project Point 連同 ROS 參考座標發布。"
groupId: ros
group: ROS2
groupOrder: 37
category: "Publish"
order: 40
inputs:
  - name: "Point"
    type: "Point Tree"
    description: "一個 Point，會轉換至訊息的參考 Frame。"
  - name: "Topic"
    type: "Text"
    description: "發布 geometry_msgs/msg/PointStamped 的 ROS2 Topic 名稱。"
    defaultValue: "/point_stamped"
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

在 Project 建立 ROS2 Bridge 連線。若 Graph 尚待求值，先使用 Run Asterism。將 Construct Point 或其他單一點輸出接入，設定 Topic 與 Frame，按 Publish 送出 PointStamped。在 ROS2 的接收端可取得帶 header 的三維點。

修改輸入後再次按 Publish，更新發布內容。右鍵選 Bake 可將對應的 Topic 加入 Display，以同一 ROS 連線檢視訂閱結果。按 Stop 釋放此節點所發布的來源。

## 輸入限制

輸入數量須恰為一個 Point。多個點可用 Publish PointCloud2。空間資料須有明確的參考座標。如果 Project 已有參考 Frame，指定的 ROS Frame 必須能透過座標關係解析。發布者與訂閱者需使用相容的 QoS。

## 相關 Node

[Subscribe PointStamped](subscribe-pointstamped.md)、[Publish PointCloud2](publish-pointcloud2.md)。
