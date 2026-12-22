---
title: "Create Object"
description: "在模擬中由既有工件建立新的幾何實例，供下一段製程使用。"
groupId: simulation
group: Workcell
groupOrder: 95
category: Object
order: 60
inputs:
  - name: "In"
    type: "Action"
    description: "接收 Flow 的執行訊號。"
  - name: "Object Reference"
    type: "Object Reference"
    description: "要操作的 Station Workspace 工件引用，可包含多個物件 ID。"
  - name: "Target Plane"
    type: "Plane"
    description: "選填。指定新實例的 Project 位姿，留空保留來源當前位姿。"
outputs:
  - name: "Done"
    type: "Action"
    description: "動作成功完成後觸發。"
  - name: "Error"
    type: "Action"
    description: "動作失敗時觸發，可用於錯誤處理。"
  - name: "Object Reference"
    type: "Object Reference"
    description: "新建立的物件 ID，後續動作可直接引用。"
  - name: "Message"
    type: "Text"
    description: "發生錯誤時的訊息。"
---

## 使用方式

將來源工件引用接入，必要時設定 Target Plane。在 Flow 中觸發 Create Object，可模擬新工件進入產線。將輸出的 Object Reference 接到 Move Object 或 Attach Object，操作剛建立的實例。

新實例及其身份屬於目前 Workcell Run。Stop 時會清除暫態實例。
