---
title: "TF"
description: "在工作空間顯示 Frame 名稱、座標軸與父子關係，理解機器人與場景中的座標連結。"
order: 10
sections:
  - id: "basic"
    title: "Basic"
    fields:
      - key: "name"
        name: "Name"
        type: "String"
        description: "場景樹與 Inspector 中顯示的項目名稱。"
        readOnly: true
        exampleValue: "TF /tf"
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
        description: "目前 TF 顯示項目使用的標準 Topic；底層同時接收 /tf 與 /tf_static。"
        readOnly: true
        exampleValue: "/tf"
      - key: "messageType"
        name: "Message Type"
        type: "String"
        description: "此功能對應的 ROS 2 訊息類型。"
        readOnly: true
        value: "tf2_msgs/msg/TFMessage"
      - key: "displayType"
        name: "Display Type"
        type: "String"
        description: "由 Message Type 自動判定的顯示類型，不是在 Inspector 手動選擇的模式。"
        readOnly: true
        value: "tf"
  - id: "display"
    title: "Display"
    fields:
      - key: "scale"
        name: "Scale"
        type: "Number"
        description: "視覺尺寸倍率，影響座標軸、標籤及箭頭頭部等呈現，不改變 Frame 位姿或機器人尺寸。"
        readOnly: true
        defaultValue: "0.5"
        options: "有限且大於 0 的數值。"
      - key: "showNames"
        name: "Show Names"
        type: "Boolean"
        description: "是否顯示 Frame 名稱。"
        readOnly: true
        defaultValue: "true"
      - key: "showAxes"
        name: "Show Axes"
        type: "Boolean"
        description: "是否顯示各 Frame 的座標軸。"
        readOnly: true
        defaultValue: "true"
      - key: "showArrows"
        name: "Show Arrows"
        type: "Boolean"
        description: "是否顯示父子 Frame 之間的關係箭頭。"
        readOnly: true
        defaultValue: "true"
---

## 使用方式

連接 Foxglove Bridge 或 Rosbridge，開啟 ROS Topics，選擇目前可用的標準 TF Topic 後加入。若同時發現 `/tf` 與 `/tf_static`，清單只提供一個 TF 入口，優先使用 `/tf`；底層仍會自動接收兩者並合併至同一份 Frame Graph。

在 Station Tree 選擇 TF 顯示項目，可以於 Inspector 閱讀 Basic、ROS Topic 與 Display 資料。目前這些欄位皆為唯讀；布林值不是可在網站或 Inspector 切換的開關。

選取 Workspace 中的 Frame 後可透過 ROS2 → Publish TFMessage 發布至 `/tf`。在 Asterism 中可將 Plane 接到 Robot → Frame，再接到 Publish TFMessage，或以 Subscribe TFMessage 直接預覽收到的 Frame。

## 顯示行為

Frame 的位置與方向會轉換到目前 Project 參考座標。座標關係可解析時，Workspace 顯示名稱、座標軸與父子關係箭頭；無法解析時不顯示該 Frame。TF Graph 則顯示收到的 ROS 座標階層。

Scale 是視覺尺寸倍率，不是機器人縮放、座標距離或公尺值。Show Names、Show Axes 與 Show Arrows 分別決定名稱、座標軸及關係箭頭是否呈現。

Station Tree 的 Visible 只控制此項目的三維顯示，不停止共用 TF 接收。斷線後會取消訂閱並清除收到的 ROS TF；重新連線後再接收資料。

## 支援範圍與限制

目前 TF 顯示入口只接受 `/tf` 與 `/tf_static` 的 `tf2_msgs/msg/TFMessage`，不將任意其他名稱的同型別 Topic 當成 TF 顯示來源。Frame Graph 保存最新關係，沒有完整的時間歷史、插值或 tf2 Buffer 查詢。
