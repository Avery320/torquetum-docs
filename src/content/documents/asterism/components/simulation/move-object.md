---
title: "Move Object"
description: "使用指定的 Project 位姿與虛擬時間直接移動工件。"
groupId: simulation
group: Workcell
groupOrder: 95
category: Object
order: 50
inputs:
  - name: "In"
    type: "Action"
    description: "接收 Flow 的執行訊號。"
  - name: "Object Reference"
    type: "Object Reference"
    description: "要操作的 Station Workspace 工件引用，可包含多個物件 ID。"
  - name: "Target Plane"
    type: "Plane"
    description: "工件的目標 Project 位姿，包含原點與方向。"
  - name: "Duration (s)"
    type: "Number"
    description: "移動時間（秒）。0 表示立即完成，正值則插值更新位置與方向。"
    defaultValue: "0"
outputs:
  - name: "Done"
    type: "Action"
    description: "動作成功完成後觸發。"
  - name: "Error"
    type: "Action"
    description: "動作失敗時觸發，可用於錯誤處理。"
  - name: "Object Reference"
    type: "Object Reference"
    description: "已移動的工件引用。正 Duration 時，移動時間結束後與 Done 一起可用。"
  - name: "Message"
    type: "Text"
    description: "發生錯誤時的訊息。"
---

## 使用方式

將 [Object Reference](object-reference.md) 接入，設定 Target Plane 並觸發 Action。例如使用 Construct Plane 指定工件的放置位置，Duration 設為 2，工件會於兩秒虛擬時間內到達該位姿，完成後才觸發 Done。

工件須先解除父座標附著。若連接多個工件，每個工件會移至同一個目標位姿。
