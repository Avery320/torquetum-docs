---
title: "Subscribe TFMessage"
description: "讀取 Project 中的 ROS2 TF 與既有 Frame 父子座標關係。"
groupId: ros
group: ROS2
groupOrder: 37
category: "Subscribe"
order: 170
outputs:
  - name: "Frames"
    type: "Frame List"
    description: "目前 Project Frame 關係清單，包含可取得的本地及 ROS2 座標關係。"
controls:
  - name: "Subscribe"
    type: "Button"
    description: "開始接收指定資料，新的訊息會更新節點輸出。"
  - name: "Stop"
    type: "Button"
    description: "停止目前的訂閱並清除節點的接收結果。"
---

## 使用方式

在 Project 建立 ROS2 Bridge 連線。若 Graph 尚待求值，先使用 Run Asterism。按 Subscribe 後，節點讀取 Project 的 Frame 關係，其中已接收的 /tf 與 /tf_static 會隨資料更新。可透過 Preview 檢視能解析到 Project 的 Frame 座標標註。

按 Stop 停止此節點的更新。右鍵 Bake 可將 TF Topic 加入 Display。

## 輸入限制

本節點使用 Project 已有的 Frame 關係與 ROS2 連線。Frame 的顯示位置取決於可解析的父子關係及已設定的參考座標。

## 相關 Node

[Frame](../robot/frame.md)、[Publish TFMessage](publish-tfmessage.md)。
