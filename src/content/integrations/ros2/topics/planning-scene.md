---
title: "Planning Scene"
description: "發布與接收 MoveIt 世界碰撞物件，在工作空間查看場景。"
order: 60
sections:
  - id: "basic"
    title: "Basic"
    fields:
      - key: "name"
        name: "Name"
        type: "String"
        description: "場景樹與 Inspector 中顯示的項目名稱。"
        readOnly: true
        exampleValue: "Planning Scene /planning_scene"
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
        exampleValue: "/planning_scene"
      - key: "messageType"
        name: "Message Type"
        type: "String"
        description: "此功能對應的 ROS 2 訊息類型。"
        readOnly: true
        value: "moveit_msgs/msg/PlanningScene"
      - key: "displayType"
        name: "Display Type"
        type: "String"
        description: "由 Message Type 自動判定的顯示類型，不是在 Inspector 手動選擇的模式。"
        readOnly: true
        value: "planning-scene"
---

## 使用方式

加入 `moveit_msgs/msg/PlanningScene` Topic，接收 MoveIt 的世界碰撞物件並顯示於 Workspace。`/planning_scene` 是範例名稱，不是固定或自動存在的 Topic。

目前 Inspector 只有 Basic 與 ROS Topic，沒有額外的 Display 或診斷參數面板；所有列出的欄位皆為唯讀。

## 從 Torquetum 發布

連線後選取作為碰撞物件的幾何，從 ROS2 Ribbon 或指令列啟動 `Publish PlanningScene`，設定 Topic、Frame 後按 Enter。預設 Topic 為 `/planning_scene`，接收端使用 `moveit_msgs/msg/PlanningScene`。重複發布同一 Station 物件會更新其形狀與位姿，並保留場景的其他物件。

## 場景同步

初次訂閱與重連時，程式會嘗試呼叫 Topic 所在命名空間的 `get_planning_scene`，取得完整場景，再持續套用收到的 Topic 更新。例如 `/planning_scene` 對應 `/get_planning_scene`，`/move_group/monitored_planning_scene` 對應 `/move_group/get_planning_scene`。Bridge 必須能提供對應 Service，Foxglove 也需要提供其訊息定義。

若尚未取得完整場景而 Service 不可用，仍繼續接收 Topic，但資料可能不完整，會透過 Runtime Log 提示。收到完整場景會取代舊的世界物件狀態，`is_diff=true` 則套用增量更新。

物件支援 ADD、REMOVE、APPEND、MOVE。APPEND 保留既有物件的位姿並加入形狀；MOVE 需要既有物件，且不重建其形狀清單。同一 Topic 的多個顯示項目共用場景接收狀態，Visible 只控制各自的呈現。最後一個顯示項目移除時，會取消訂閱及等待中的初始同步。

## 幾何與座標

支援 Box、Sphere、Cylinder、Cone、三角網格與平面。尺寸、索引及位姿會先經驗證；不合法的物件會記錄警告。無限平面以現有的有限 Plane 符號呈現，不表示將其方程式改成有限尺寸。

場景的 fixed frame transforms、物件與 subframe 用於解析至 Project 參考座標；場景專用 transforms 不寫入全域 TF。座標尚未對應時保留物件，但暫不顯示，待取得對應關係後再解析。

## 支援範圍與限制

此 Topic 顯示 MoveIt 的世界碰撞物件。Attached collision objects、Octomap 與 RobotState 顯示尚未提供。

## Bake 至 Workspace

從 Station Tree 選取已連線的 Planning Scene Topic，在指令列執行 `Bake Planning Scene Object`，選擇物件 ID 後確認。物件與各形狀的位姿會保留在 Project 座標。Box、Sphere、Cylinder 和 Cone 會儲存成具原生參數的 BRep，三角網格會保留為 Mesh。
