---
title: "Send Action"
description: "以標準 ROS2 Action 介面送出 Goal，取得 Feedback、Result 與 Status。"
groupId: ros
group: ROS2
groupOrder: 37
category: "Action"
order: 230
inputs:
  - name: "Action"
    type: "Text"
    description: "ROS2 Action 名稱。"
    defaultValue: "空字串"
  - name: "Action Type"
    type: "Text"
    description: "Action 類型，格式為 package/action/Type。"
    defaultValue: "空字串"
  - name: "Goal"
    type: "Value"
    description: "單一符合 Action 規格的 Goal 物件，可由接線提供或以 JSON 物件文字輸入。"
    defaultValue: "{}"
outputs:
  - name: "Feedback"
    type: "Value"
    description: "Action 執行期間最新收到的 Feedback 資料。"
  - name: "Result"
    type: "Value"
    description: "Action 完成後傳回的 Result 資料。"
  - name: "Status"
    type: "Number"
    description: "Action Goal 的 ROS2 數值狀態。"
controls:
  - name: "Send"
    type: "Button"
    description: "依目前的資料發送一個 Action Goal。"
  - name: "Cancel"
    type: "Button"
    description: "向 ROS2 Action Server 發出目前 Goal 的取消請求。"
---

## 使用方式

建立 Project ROS2 連線後，確認所要呼叫的 Action 名稱、型別與 Goal 欄位。若 Graph 尚待求值，先使用 Run Asterism。完成後按 Send 送出目標。可使用 Feedback 檢視執行進度，使用 Result 和 Status 檢查執行結果。需要取消正在執行的 Goal 時按 Cancel。

## 輸入限制

Action 必須存在，型別與 Goal 須相符。取消是否被接受及實際執行結果由 Action Server 決定。

## 相關 Node

[Call Service](call-service.md)、[MoveIt Plan & Execute](moveit-plan-execute.md)。
