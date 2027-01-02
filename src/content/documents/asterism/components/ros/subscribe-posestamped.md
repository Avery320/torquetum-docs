---
title: "Subscribe PoseStamped"
description: "訂閱 PoseStamped 並將位置與姿態轉換成 Plane。"
groupId: ros
group: ROS2
groupOrder: 37
category: "Subscribe"
order: 140
inputs:
  - name: "Topic"
    type: "Text"
    description: "要接收 geometry_msgs/msg/PoseStamped 的 ROS2 Topic 名稱。"
    defaultValue: "/pose_stamped"
  - name: "Project Frame"
    type: "Text"
    description: "選用。明確指定 ROS 與 Project 參考座標的對齊 Frame，留空沿用已設定的 Project 參考。"
    defaultValue: "空字串"
outputs:
  - name: "Plane"
    type: "Plane"
    description: "最新已解析的 Plane，其原點與三軸方向對應 ROS Pose。"
controls:
  - name: "Subscribe"
    type: "Button"
    description: "開始接收指定資料，新的訊息會更新節點輸出。"
  - name: "Stop"
    type: "Button"
    description: "停止目前的訂閱並清除節點的接收結果。"
---

## 使用方式

在 Project 建立 ROS2 Bridge 連線。若 Graph 尚待求值，先使用 Run Asterism。指定 PoseStamped Topic、按 Subscribe，再以 Plane 接入後續的幾何或 IK 節點。例如可檢查外部提供之 TCP 位置和方向。

更換 Topic 或輸入參數後再次按 Subscribe，重新建立訂閱。按 Stop 可停止更新。右鍵選 Bake 可將對應 Topic 加入 Display。若要保存目前已解析的幾何資料，可再使用 Bake Geometry 或 Bake Geometry Tree。

## 輸入限制

訊息座標須能透過 Frame 關係解析到 Project，未能解析的空間資料在解析完成前不會產生相應的幾何結果。

## 相關 Node

[Publish PoseStamped](publish-posestamped.md)、[Subscribe PoseArray](subscribe-posearray.md)。
