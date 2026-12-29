---
title: "Set Preview Appearance"
description: "接受 Flow 觸發，設定指定幾何輸出的暫時預覽顏色或可見性。"
groupId: display
group: Display
groupOrder: 70
category: "Preview"
order: 190
inputs:
  - name: "In"
    type: "Action"
    description: "觸發一次外觀更新的 Flow 訊號，可連接多個來源。"
  - name: "Target"
    type: "Geometry Tree"
    description: "欲調整預覽的上游幾何輸出，須直接連接一個來源。"
  - name: "Color"
    type: "Color"
    description: "選用的單一顏色及透明度。未連線時保留現有顏色設定。"
  - name: "Visible"
    type: "Boolean"
    description: "選用的可見性，false 為隱藏，true 為顯示設定。未連線時保留現有設定。"
---

## 使用方式

將有幾何預覽的節點輸出接入 Target，接上 Color Swatch 或 Boolean，再由 Flow 的 Trigger 等訊號接入 In 觸發更新。Color、Visible 可以分別或同時使用。

變更只作用於暫時預覽。Flow 停止時恢復原預覽，來源幾何資料及其 Bake 結果維持原有設定。

## 相關 Node

[Color Swatch](color-swatch.md)、[Boolean](../parameter/boolean.md)、[Set Preview Transform](set-preview-transform.md)。
