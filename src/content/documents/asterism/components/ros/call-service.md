---
title: "Call Service"
description: "透過 Project ROS2 連線呼叫指定的 Service，取得回應資料。"
groupId: ros
group: ROS2
groupOrder: 37
category: "Service"
order: 210
inputs:
  - name: "Service"
    type: "Text"
    description: "ROS2 Service 名稱。"
    defaultValue: "空字串"
  - name: "Service Type"
    type: "Text"
    description: "Service 類型，格式為 package/srv/Type。"
    defaultValue: "空字串"
  - name: "Request"
    type: "Value"
    description: "單一符合 Service 規格的 Request 物件，可由接線提供或以 JSON 物件文字輸入。"
    defaultValue: "{}"
outputs:
  - name: "Response"
    type: "Value"
    description: "Service 完成後傳回的 Response 資料。"
controls:
  - name: "Call"
    type: "Button"
    description: "以目前輸入發出一次 Service 呼叫。"
---

## 使用方式

連線 ROS2 後，設定 Service 名稱及 Service Type，填寫其 Request 欄位，例如可對已存在的 `/example_service` 使用 `std_srvs/srv/Trigger` 與 `{}`。若 Graph 尚待求值，先使用 Run Asterism。完成後按 Call 送出請求，將 Response 接到 Panel 檢視回應。

## 輸入限制

Service 必須存在，型別及 Request 欄位須與該 Service 定義一致。

## 相關 Node

[Apply Planning Scene](apply-planning-scene.md)、[Send Action](send-action.md)。
