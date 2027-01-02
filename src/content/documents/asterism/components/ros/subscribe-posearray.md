---
title: "Subscribe PoseArray"
description: "訂閱 PoseArray 並依訊息順序輸出 Project Plane 清單。"
groupId: ros
group: ROS2
groupOrder: 37
category: "Subscribe"
order: 150
inputs:
  - name: "Topic"
    type: "Text"
    description: "要接收 geometry_msgs/msg/PoseArray 的 ROS2 Topic 名稱。"
    defaultValue: "/poses"
  - name: "Project Frame"
    type: "Text"
    description: "選用。明確指定 ROS 與 Project 參考座標的對齊 Frame，留空沿用已設定的 Project 參考。"
    defaultValue: "空字串"
outputs:
  - name: "Plane"
    type: "Plane List"
    description: "依原訊息順序排列的有效 Plane 清單。"
controls:
  - name: "Subscribe"
    type: "Button"
    description: "開始接收指定資料，新的訊息會更新節點輸出。"
  - name: "Stop"
    type: "Button"
    description: "停止目前的訂閱並清除節點的接收結果。"
---

## 使用方式

在 Project 建立 ROS2 Bridge 連線。若 Graph 尚待求值，先使用 Run Asterism。指定 PoseArray Topic 後按 Subscribe。Pose 的位置及方向會轉換至 Project，可將結果接到 Plane 或 List 類別的節點。

更換 Topic 或輸入參數後再次按 Subscribe，重新建立訂閱。按 Stop 可停止更新。右鍵選 Bake 可將對應 Topic 加入 Display。若要保存目前已解析的幾何資料，可再使用 Bake Geometry 或 Bake Geometry Tree。

## 輸入限制

訊息座標須能透過 Frame 關係解析到 Project，未能解析的空間資料在解析完成前不會產生相應的幾何結果。

## 相關 Node

[Publish PoseArray](publish-posearray.md)、[Subscribe Path](subscribe-path.md)。
