---
title: "Marker"
description: "將 ROS 訊息中的標記與幾何提示顯示在三維工作空間。"
order: 40
sections:
  - id: "basic"
    title: "Basic"
    fields:
      - key: "name"
        name: "Name"
        type: "String"
        description: "場景樹與 Inspector 中顯示的項目名稱。"
        readOnly: true
        exampleValue: "Marker /visualization_marker"
      - key: "type"
        name: "Type"
        type: "String"
        description: "Project 實體種類，與 ROS Message Type 不同。"
        readOnly: true
        value: "Ros Topic"
  - id: "ros-topic"
    title: "ROS Topic"
    fields:
      - key: "topicName"
        name: "Topic"
        type: "String"
        description: "加入項目時選擇的實際 Topic 名稱。這裡的名稱只作為範例，不是固定預設值。"
        readOnly: true
        exampleValue: "/visualization_marker"
      - key: "messageType"
        name: "Message Type"
        type: "String"
        description: "此功能對應的 ROS 2 訊息類型。"
        readOnly: true
        value: "visualization_msgs/msg/Marker"
      - key: "displayType"
        name: "Display Type"
        type: "String"
        description: "由 Message Type 自動判定的顯示類型，不是在 Inspector 手動選擇的模式。"
        readOnly: true
        value: "marker"
  - id: "display"
    title: "Display"
    fields:
      - key: "color"
        name: "Color"
        type: "String"
        description: "未指定時沿用訊息色彩；指定時覆寫 RGB，仍保留訊息透明度的影響。"
        readOnly: true
        defaultValue: "Message"
      - key: "opacity"
        name: "Opacity"
        type: "Number"
        description: "乘上訊息原始透明度的顯示倍率。"
        readOnly: true
        defaultValue: "1"
        options: "0 至 1"
---

## 使用方式

加入 `visualization_msgs/msg/Marker` Topic，將訊息中的幾何標記呈現於 Workspace。`/visualization_marker` 僅為 Topic 名稱範例。Inspector 顯示 Basic、ROS Topic 及 Display，目前全部為唯讀。

每個標記以 `namespace` 與 `id` 辨識。action 0 新增或替換標記，action 2 刪除指定標記，action 3 清空此來源中的標記。正值 lifetime 從本機接收時計算，並定期檢查移除。

## 座標與顯示

標記使用 `header.frame_id` 與 pose 轉換至 Project 參考座標；Frame 缺失或無法解析時，保留資料但暫不顯示，並透過 Runtime Log 提示。

一般標記在第一次可解析時固定於當時參考座標，`frame_locked=true` 才持續依 Frame 變化更新。Visible 隱藏顯示但不取消訂閱；移除顯示項目或斷線後會清理對應接收狀態。

Color 未指定時沿用訊息顏色；指定時覆寫 RGB。Opacity 是訊息原始透明度的乘數，不是無條件替換訊息 alpha。

## 支援範圍與限制

目前實際建立幾何的類型為 Arrow、Cube、Sphere、Cylinder、Line Strip、Line List、Points、Triangle List，共八種。Cube List、Sphere List、Text View Facing、Mesh Resource 雖在常數定義中出現，目前沒有對應的幾何建立分支，不列為已支援。

Line Strip 至少需要兩點，Line List 需要偶數點，Triangle List 的點數必須為三的倍數。對應數量的逐點色彩可用於支援的點／線繪製；不能據此宣稱所有 Marker 都具有完全相同的頂點色彩行為。不支援的類型或無效幾何會記錄警告。
