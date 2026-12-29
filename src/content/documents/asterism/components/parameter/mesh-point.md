---
title: "Mesh Point"
description: "保存網格面索引及重心座標，依目前 Mesh 重建位置。"
groupId: parameter
group: Parameter
groupOrder: 30
category: "Geometry Data"
order: 370
inputs:
  - name: "Mesh"
    type: "Mesh"
    description: "離散網格。"
  - name: "Saved location"
    type: "Value"
    description: "選填的 Mesh Point Location 資料，優先於手動索引。"
  - name: "Face index"
    type: "Number"
    description: "零起算的面索引。"
    defaultValue: "0"
  - name: "Triangle within face"
    type: "Number"
    description: "邏輯面中三角面的局部索引。"
    defaultValue: "0"
  - name: "Barycentric weights"
    type: "Vector"
    description: "三角面內各頂點的重心權重。"
outputs:
  - name: "Location"
    type: "Value"
    description: "可傳遞並重新求值的 Mesh Point 位置描述。"
  - name: "Point"
    type: "Point"
    description: "位置點。"
controls:
  - name: "Set Selection"
    type: "Button"
    description: "Set Selection 操作按鈕。"
  - name: "Clear"
    type: "Button"
    description: "清除既有專案幾何參考。"
---

## 使用方式

可接入 Mesh 及 Face index、Triangle within face 和 Barycentric weights，或使用 Set Selection 參考專案中的單一 Mesh。Location 保存網格來源與局部面座標；接入 Saved location 時優先使用保存資料。只要來源拓撲索引仍有效，幾何更新後可重新求取 Point。

## 輸入限制

所引用的 Mesh 須仍存在，面及三角索引須有效。使用 Clear 可清除專案物件參考。
