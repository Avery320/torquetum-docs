---
title: "Marker Array"
description: "接收多個 ROS 標記，在同一個場景中呈現空間資訊。"
order: 50
sections:
  - id: "basic"
    title: "Basic"
    fields:
      - key: "name"
        name: "Name"
        type: "String"
        description: "場景樹與 Inspector 中顯示的項目名稱。"
        readOnly: true
        exampleValue: "Marker /visualization_marker_array"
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
        exampleValue: "/visualization_marker_array"
      - key: "messageType"
        name: "Message Type"
        type: "String"
        description: "此功能對應的 ROS 2 訊息類型。"
        readOnly: true
        value: "visualization_msgs/msg/MarkerArray"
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

加入 `visualization_msgs/msg/MarkerArray` Topic，在一個顯示項目中接收多個標記。`/visualization_marker_array` 僅為名稱範例。此項目與 Marker 共用 `marker` 顯示類型，但文件與側邊入口分開管理。Inspector 的 Basic、ROS Topic、Display 欄位目前皆為唯讀。

陣列中的 Marker 依順序處理，各自保留 namespace、id、Frame、pose、顏色及 lifetime。同一 namespace／id 的新資料會替換原標記；action 2 移除指定標記，action 3 會清空目前標記，後續陣列項目仍可再次加入。

## 從 Torquetum 發布

連接 ROS Bridge 後，在 Workspace 或 Station Tree 選取幾何，可混選不同類型。從 ROS2 Ribbon 或指令列啟動 `Publish MarkerArray`，設定與幾何座標一致的 `Frame`，再按 Enter。Topic 預設為 `/visualization_marker_array`。接收端訂閱同一個 `MarkerArray` Topic，並使用相同的 Fixed Frame 或透過 TF 連到它。

若第一次發布才在 ROS Topics 看到該 Topic，請先加入訂閱再發布一次。使用 Volatile QoS 時，接收端從訂閱後的新發布開始接收。

## 座標與顯示

每個 Marker 以自己的 `header.frame_id` 與 pose 轉換至 Project 參考座標。一般標記於第一次可解析時固定，`frame_locked=true` 的標記持續隨 Frame 更新。Frame 無法解析的標記暫不顯示，其他可解析的標記不因此全部消失。

Color 可覆寫此顯示項目的 RGB；未指定時保留各訊息顏色。Opacity 乘上每個標記原有的透明度。Visible 隱藏整組顯示但不停止接收。

## 支援範圍與限制

支援 Arrow、Cube、Sphere、Cylinder、Line Strip、Line List、Points、Triangle List。Cube List、Sphere List、文字及外部 Mesh Resource 尚未實作幾何建立。線段與三角形所需的點數限制和 Marker 相同。

生命週期依各標記的 lifetime 計算。刪除顯示項目或斷線會清理對應訂閱與標記狀態；不將這份顯示資料視為永久保存的幾何模型。
