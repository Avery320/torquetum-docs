---
title: "Compressed Image"
description: "接收壓縮相機影像，將影像資料帶入 Camera 畫面與工作空間。"
order: 30
sections:
  - id: "basic"
    title: "Basic"
    fields:
      - key: "name"
        name: "Name"
        type: "String"
        description: "場景樹與 Inspector 中顯示的項目名稱。"
        readOnly: true
        exampleValue: "Compressed Image /camera/image/compressed"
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
        exampleValue: "/camera/image/compressed"
      - key: "messageType"
        name: "Message Type"
        type: "String"
        description: "此功能對應的 ROS 2 訊息類型。"
        readOnly: true
        value: "sensor_msgs/msg/CompressedImage"
      - key: "displayType"
        name: "Display Type"
        type: "String"
        description: "由 Message Type 自動判定的顯示類型，不是在 Inspector 手動選擇的模式。"
        readOnly: true
        value: "compressed-image"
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

連接 Bridge 後，從 ROS Topics 選擇 `sensor_msgs/msg/CompressedImage` 類型的 Topic 並加入。`/camera/image/compressed` 是名稱範例，實際名稱由 ROS 系統提供。

Camera 面板以瀏覽器影像解碼流程顯示壓縮資料。Fit 只描述 Camera 面板的 contain、cover、stretch 配置；Max FPS 是本機解碼更新上限，不改變相機或 ROS 發布頻率。Inspector 中這些欄位目前皆為唯讀。

## 三維投影

尋找 CameraInfo 時，先移除 Topic 尾端的 `/compressed`，再尋找相同命名空間的 `camera_info`。例如 `/camera/image/compressed` 對應 `/camera/camera_info`；不採用其他命名空間的任意相機資訊。

Workspace 投影需要有效 CameraInfo、與解碼影像一致的尺寸、可解析至 Project 的相機 Frame 及可見狀態。投影平面位於相機光學座標前方一公尺深度，不是深度感測結果。Camera 面板可在沒有有效校正或 TF 時顯示已解碼影像。

Visible 控制 Workspace 投影，不停止訂閱或直接關閉 Camera 面板。刪除項目或斷線時會清理訂閱與影像資源。

## 支援範圍與限制

程式依 `format` 選用 PNG 或 JPEG 解碼路徑，再交由瀏覽器解碼；訊息資料可為二進位資料或可轉換的 Base64。這不代表支援 compressedDepth、H.264 或其他串流編碼。

若格式、資料或瀏覽器解碼失敗，會記錄警告；不以解碼器能嘗試讀取其他資料推導為正式支援。
