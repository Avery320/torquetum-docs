---
title: "Subscribe MarkerArray"
description: "訂閱 MarkerArray，將可解析的 Marker 轉為 Project 幾何清單。"
groupId: ros
group: ROS2
groupOrder: 37
category: "Subscribe"
order: 100
inputs:
  - name: "Topic"
    type: "Text"
    description: "要接收 visualization_msgs/msg/MarkerArray 的 ROS2 Topic 名稱。"
    defaultValue: "/visualization_marker_array"
  - name: "Project Frame"
    type: "Text"
    description: "選用。明確指定 ROS 與 Project 參考座標的對齊 Frame，留空沿用已設定的 Project 參考。"
    defaultValue: "空字串"
outputs:
  - name: "Geometry"
    type: "Geometry List"
    description: "目前可解析且有效的 Marker 幾何資料，會依 Marker 的更新與刪除變更。"
controls:
  - name: "Subscribe"
    type: "Button"
    description: "開始接收指定資料，新的訊息會更新節點輸出。"
  - name: "Stop"
    type: "Button"
    description: "停止目前的訂閱並清除節點的接收結果。"
---

## 使用方式

在 Project 建立 ROS2 Bridge 連線。若 Graph 尚待求值，先使用 Run Asterism。輸入要接收的 MarkerArray Topic，按 Subscribe。可使用 Preview 檢視轉換後的幾何，也可以連接 Geometry 參數或後續節點處理。

更換 Topic 或輸入參數後再次按 Subscribe，重新建立訂閱。按 Stop 可停止更新。右鍵選 Bake 可將對應 Topic 加入 Display。若要保存目前已解析的幾何資料，可再使用 Bake Geometry 或 Bake Geometry Tree。

## 輸入限制

僅會輸出支援轉換的 Marker 內容。訊息座標須能透過 Frame 關係解析到 Project，未能解析的空間資料在解析完成前不會產生相應的幾何結果。

## 相關 Node

[Publish MarkerArray](publish-markerarray.md)、[Subscribe Marker](subscribe-marker.md)。
