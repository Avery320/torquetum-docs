---
title: "Delete Object"
description: "於模擬中移除指定工件，可表示成品離開工作單元。"
groupId: simulation
group: Workcell
groupOrder: 95
category: Object
order: 70
inputs:
  - name: "In"
    type: "Action"
    description: "接收 Flow 的執行訊號。"
  - name: "Object Reference"
    type: "Object Reference"
    description: "要操作的 Station Workspace 工件引用，可包含多個物件 ID。"
outputs:
  - name: "Done"
    type: "Action"
    description: "動作成功完成後觸發。"
  - name: "Error"
    type: "Action"
    description: "動作失敗時觸發，可用於錯誤處理。"
  - name: "Message"
    type: "Text"
    description: "發生錯誤時的訊息。"
---

## 使用方式

連接工件引用並觸發 Action。刪除後 Object State 的 Exists 對應位置會更新為 false。若其他工件仍附著在目標工件上，須先解除子物件的附著關係。

這項動作只影響目前 Run 的物件狀態。Stop 後會還原原始 Station 幾何。
