---
title: "Publish TFMessage"
description: "將命名 Frame 的父子座標關係發布至 ROS2 /tf。"
groupId: ros
group: ROS2
groupOrder: 37
category: "Publish"
order: 80
inputs:
  - name: "Frame"
    type: "Frame Tree"
    description: "一個或多個由 IK 的 Frame 節點建立的父子 Frame 關係。"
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
    defaultValue: "100"
controls:
  - name: "Publish"
    type: "Button"
    description: "讀取目前接入的資料並開始或更新此節點的發布。"
  - name: "Stop"
    type: "Button"
    description: "停止此節點的發布並釋放其來源。"
---

## 使用方式

在 Project 建立 ROS2 Bridge 連線。若 Graph 尚待求值，先使用 Run Asterism。以 Frame 命名 Project 中的各座標，設定對應的 Parent Frame，再將 Frame 資料接入此節點。按 Publish 後，節點透過 /tf 發布這些父子相對轉換。

修改輸入後再次按 Publish，更新發布內容。右鍵選 Bake 可將對應的 Topic 加入 Display，以同一 ROS 連線檢視訂閱結果。按 Stop 釋放此節點所發布的來源。

此節點發布動態 TF，會在發布期間更新時間戳並持續送出轉換。Stop 後停止提供該來源的轉換，接收端會依其 TF 緩衝區處理已接收的歷史資料。

若尚未設定 Project 的 ROS 參考座標，並且輸入的 Frame 關係有唯一根座標，發布時會使用該根座標建立 Project 的參考。

## 輸入限制

須接入至少一個有效 Frame 關係，父子 ID 須不同。應確保 Frame 的父子關係與 ROS2 系統一致。發布者與訂閱者需使用相容的 QoS。

## 相關 Node

[Frame](../robot/frame.md)、[Subscribe TFMessage](subscribe-tfmessage.md)。
