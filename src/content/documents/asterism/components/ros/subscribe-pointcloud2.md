---
title: "Subscribe PointCloud2"
description: "訂閱 ROS2 點雲訊息，輸出轉換到 Project 座標的 Point 清單。"
groupId: ros
group: ROS2
groupOrder: 37
category: "Subscribe"
order: 120
inputs:
  - name: "Topic"
    type: "Text"
    description: "要接收 sensor_msgs/msg/PointCloud2 的 ROS2 Topic 名稱。"
    defaultValue: "/points"
  - name: "Project Frame"
    type: "Text"
    description: "選用。明確指定 ROS 與 Project 參考座標的對齊 Frame，留空沿用已設定的 Project 參考。"
    defaultValue: "空字串"
outputs:
  - name: "Point"
    type: "Point List"
    description: "可解析的點雲三維點座標清單。"
controls:
  - name: "Subscribe"
    type: "Button"
    description: "開始接收指定資料，新的訊息會更新節點輸出。"
  - name: "Stop"
    type: "Button"
    description: "停止目前的訂閱並清除節點的接收結果。"
---

## 使用方式

在 Project 建立 ROS2 Bridge 連線。若 Graph 尚待求值，先使用 Run Asterism。指定 PointCloud2 Topic，例如 /points。按 Subscribe 後，根據訊息的座標與 x、y、z 欄位取得點資料，可接入其他 Point 節點進一步操作。

更換 Topic 或輸入參數後再次按 Subscribe，重新建立訂閱。按 Stop 可停止更新。右鍵選 Bake 可將對應 Topic 加入 Display。若要保存目前已解析的幾何資料，可再使用 Bake Geometry 或 Bake Geometry Tree。

## 輸入限制

PointCloud2 須含可讀取的 XYZ 欄位與有效資料配置。訊息座標須能透過 Frame 關係解析到 Project，未能解析的空間資料在解析完成前不會產生相應的幾何結果。

## 相關 Node

[Publish PointCloud2](publish-pointcloud2.md)、[Subscribe PointStamped](subscribe-pointstamped.md)。
