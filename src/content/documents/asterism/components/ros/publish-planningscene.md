---
title: "Publish PlanningScene"
description: "將 Project 碰撞幾何以場景差異訊息發布到 MoveIt。"
groupId: ros
group: ROS2
groupOrder: 37
category: "Publish"
order: 90
inputs:
  - name: "Geometry"
    type: "Geometry Tree"
    description: "要加入 MoveIt 世界場景的碰撞幾何 Data Tree，例如 Box、Sphere、Cylinder、Surface、BRep 或 Triangle Mesh。"
  - name: "Topic"
    type: "Text"
    description: "發布 moveit_msgs/msg/PlanningScene 的 ROS2 Topic 名稱。"
    defaultValue: "/planning_scene"
  - name: "Frame"
    type: "Text"
    description: "訊息使用的 ROS Frame ID，留空時使用目前 Project 的參考 Frame。"
    defaultValue: "空字串"
  - name: "Durability"
    type: "Text"
    description: "Transient Local 供相容的後加入訂閱者取得發布者保留的資料，Volatile 只提供發布期間的新資料。"
    defaultValue: "Volatile"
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
    defaultValue: "10"
controls:
  - name: "Publish"
    type: "Button"
    description: "讀取目前接入的資料並開始或更新此節點的發布。"
  - name: "Stop"
    type: "Button"
    description: "停止此節點的發布並釋放其來源。"
---

## 使用方式

在 Project 建立 ROS2 Bridge 連線。若 Graph 尚待求值，先使用 Run Asterism。將工件、治具等碰撞幾何接入，確認 Frame 與 MoveIt 規劃場景的座標關係，設定 Topic 後按 Publish。可 Bake 對應的 monitored_planning_scene 到 Display，檢視 MoveIt 回報的場景。

修改輸入後再次按 Publish，更新發布內容。右鍵選 Bake 可將對應的 Topic 加入 Display，以同一 ROS 連線檢視訂閱結果。按 Stop 釋放此節點所發布的來源。

更新和清理以此節點自身的碰撞物件識別資訊為準。如果物件已附掛在機器人上，須先在 MoveIt 解除附掛，再進行移除。

## 輸入限制

世界碰撞物件須可轉為 MoveIt 的實體形狀或三角 Mesh。單獨的 Point、Curve 與 Plane 不適用。空間資料須有明確的參考座標。如果 Project 已有參考 Frame，指定的 ROS Frame 必須能透過座標關係解析。發布者與訂閱者需使用相容的 QoS。

## 相關 Node

[Apply Planning Scene](apply-planning-scene.md)、[Subscribe PlanningScene](subscribe-planningscene.md)。
