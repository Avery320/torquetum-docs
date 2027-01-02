---
title: "MoveIt Plan & Execute"
description: "使用 MoveIt 的標準 MoveGroup Action 規劃並執行指定關節目標。"
groupId: ros
group: ROS2
groupOrder: 37
category: "Action"
order: 240
inputs:
  - name: "Joints"
    type: "Joints"
    description: "一組依關節名稱對應的目標關節姿態，使用 rad 或 m。"
  - name: "Planning Group"
    type: "Text"
    description: "MoveIt 中已定義的規劃群組名稱。僅有一個可選群組時可留空。"
    defaultValue: "空字串"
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
  - name: "Plan & Execute"
    type: "Button"
    description: "依目前 Joints 與 Planning Group 發出 MoveIt 規劃及執行 Goal。"
  - name: "Cancel"
    type: "Button"
    description: "發出取消正在執行的 MoveIt Goal 的請求。"
---

## 使用方式

在 Project 連線可執行 MoveIt Action 的 ROS2 系統。以 IK 的 Joint 建立目標姿態，接到 Joints，指定 Planning Group。若 Graph 尚待求值，先使用 Run Asterism。確認所連線的規劃群組、目標姿態及碰撞場景後，按 Plan & Execute 送出實際的規劃與執行請求。可從 Feedback、Result、Status 觀察結果。

## 輸入限制

目標需對應 MoveIt 群組的有效關節規格，規劃與執行結果由 MoveIt 系統決定。當可用規劃群組不唯一時，須明確指定 Planning Group。

## 相關 Node

[Joint](../robot/joint.md)、[Apply Planning Scene](apply-planning-scene.md)、[Send Action](send-action.md)。
