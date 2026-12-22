---
title: "Attach Object"
description: "將工件附著至既有 Frame、Robot Link（含 TCP）或另一個工件。"
groupId: simulation
group: Workcell
groupOrder: 95
category: Object
order: 30
inputs:
  - name: "In"
    type: "Action"
    description: "接收 Flow 的執行訊號。"
  - name: "Object Reference"
    type: "Object Reference"
    description: "要操作的 Station Workspace 工件引用，可包含多個物件 ID。"
  - name: "Parent"
    type: "Frame / Object Reference"
    description: "Project 中已有的 Frame 或單一工件引用。"
  - name: "Frame ID"
    type: "Text"
    description: "未連接 Parent 時指定既有 Frame 或 Robot Link 的 ID。"
outputs:
  - name: "Done"
    type: "Action"
    description: "動作成功完成後觸發。"
  - name: "Error"
    type: "Action"
    description: "動作失敗時觸發，可用於錯誤處理。"
  - name: "Object Reference"
    type: "Object Reference"
    description: "傳遞操作完成的工件引用。"
  - name: "Message"
    type: "Text"
    description: "發生錯誤時的訊息。"
---

## 使用方式

在 Flow 的取物階段觸發 Attach Object，透過 Parent 或 Frame ID 指定工具 TCP。附著瞬間保留各工件在 Project 中的位姿，後續隨父座標的運動更新。

Parent 為工件引用時須指向單一存在的工件，附著關係須避免循環。取放完成後使用 [Detach Object](detach-object.md)。
