---
title: "Get Event Data"
description: "從 Flow 的 Workspace 事件中擷取鍵盤、指標與命中資訊。"
groupId: flow
group: Flow
groupOrder: 90
category: Viewport
order: 180
inputs:
  - name: "Event"
    type: "Value"
    description: "來自 Keyboard、Mouse Click、Pointer 或 Viewer Event Listener 的事件。"
outputs:
  - name: "Type"
    type: "Text"
    description: "事件類型。"
  - name: "Time (ms)"
    type: "Number"
    description: "事件時間（毫秒）。"
  - name: "Key"
    type: "Text"
    description: "鍵盤鍵值。"
  - name: "Key Code"
    type: "Text"
    description: "鍵盤按鍵代碼。"
  - name: "Button"
    type: "Number"
    description: "滑鼠按鍵編號。"
  - name: "X (px)"
    type: "Number"
    description: "指標 X 座標（像素）。"
  - name: "Y (px)"
    type: "Number"
    description: "指標 Y 座標（像素）。"
  - name: "Wheel X"
    type: "Number"
    description: "水平滾動量。"
  - name: "Wheel Y"
    type: "Number"
    description: "垂直滾動量。"
  - name: "Wheel Mode"
    type: "Number"
    description: "滾動量的單位模式。"
  - name: "Target ID"
    type: "Text"
    description: "命中物件識別碼。"
  - name: "Target Name"
    type: "Text"
    description: "命中物件名稱。"
  - name: "Hit Point"
    type: "Point"
    description: "命中位置（Project 座標）。"
---

## 使用方式

接入事件來源的 Event。各欄位依事件類型提供，例如 Tap 可提供指標座標與命中物件資料，Keyboard 可提供 Key 與 Key Code。該事件沒有提供的欄位為空值。
