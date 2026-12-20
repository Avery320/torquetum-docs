---
title: "Image"
description: "接收 ROS 相機影像，於 Camera 畫面與工作空間中查看感測器資料。"
order: 20
sections:
  - id: "basic"
    title: "Basic"
    fields:
      - key: "name"
        name: "Name"
        type: "String"
        description: "場景樹與 Inspector 中顯示的項目名稱。"
        readOnly: true
        exampleValue: "Image /camera/image_raw"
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
        exampleValue: "/camera/image_raw"
      - key: "messageType"
        name: "Message Type"
        type: "String"
        description: "此功能對應的 ROS 2 訊息類型。"
        readOnly: true
        value: "sensor_msgs/msg/Image"
      - key: "displayType"
        name: "Display Type"
        type: "String"
        description: "由 Message Type 自動判定的顯示類型，不是在 Inspector 手動選擇的模式。"
        readOnly: true
        value: "image"
  - id: "display"
    title: "Display"
    fields:
      - key: "fit"
        name: "Fit"
        type: "String"
        description: "Camera 面板中的影像配置方式，不改變三維投影的相機校正或深度。"
        readOnly: true
        defaultValue: "contain"
        options: "contain：保留完整影像；cover：填滿並裁切；stretch：拉伸填滿。"
      - key: "maxFps"
        name: "Max FPS"
        type: "Number"
        description: "限制本機影像解碼更新頻率；不改變 ROS Topic 的發布頻率。"
        readOnly: true
        defaultValue: "15"
        options: "有限且大於 0 的數值。"
---

## 使用方式

連接 Bridge 後，從 ROS Topics 選擇 `sensor_msgs/msg/Image` 類型的 Topic 並加入。文件中的 `/camera/image_raw` 僅為名稱範例，不是固定 Topic 或保證存在的資料源。

Camera 面板可直接查看成功解碼的影像。Fit 的 contain 保留完整畫面，cover 填滿並裁切，stretch 拉伸填滿；Max FPS 限制本機影像解碼更新頻率，不改變 ROS 發布頻率。目前 Inspector 欄位皆為唯讀。

## 三維投影

系統會在相同命名空間尋找 `sensor_msgs/msg/CameraInfo`，例如 `/camera/image_raw` 對應 `/camera/camera_info`。不會從其他不相關的 CameraInfo Topic 任意猜選。

Workspace 投影需要有效的 CameraInfo 投影矩陣、相同的影像尺寸、可解析至 Project 參考座標的相機 Frame，以及可見狀態。投影位於相機光學座標前方一公尺深度，不代表量測到的物體深度或深度重建。Camera 面板不需要這些校正與 TF 條件才能顯示已解碼影像。

Visible 控制 Workspace 投影，不停止影像訂閱，也不直接關閉 Camera 面板。每個匯入項目的 Camera 面板與 Workspace 共用同一份解碼影像。

## 支援範圍與限制

未壓縮影像目前支援 `rgb8`、`bgr8`、`rgba8`、`bgra8`、`mono8`，並依訊息的 `step` 讀取各列資料。影像大小必須為正整數且資料長度足夠。

目前沒有對其他像素編碼提供解碼分支，不將 16-bit 深度影像或浮點深度影像列為已支援。解碼失敗會記錄警告。刪除顯示項目或斷線時會清理對應訂閱與影像資源。
