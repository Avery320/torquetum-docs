---
title: "Detach Object"
description: "解除工件的附著關係，並保留釋放當下的 Project 位姿。"
groupId: simulation
group: Workcell
groupOrder: 95
category: Object
order: 40
inputs:
  - name: "In"
    type: "Action"
    description: "接收 Flow 的執行訊號。"
  - name: "Object Reference"
    type: "Object Reference"
    description: "要操作的 Station Workspace 工件引用，可包含多個物件 ID。"
  - name: "Parent"
    type: "Frame"
    description: "選填的固定 Station Frame，可作為釋放後的父座標。"
  - name: "Frame ID"
    type: "Text"
    description: "未連接 Parent 時，指定固定 Station Frame 的 ID。留空則釋放至 Project 根座標。"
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

在搬運至目標位置、機器人放置工件時觸發 Detach Object。Parent 與 Frame ID 均留空即可解除附著並將工件留在當前位置。

需要透過 Move Object 指定新的世界位姿時，先將工件釋放至 Project 根座標。可選的釋放父座標限 Station Frame。
