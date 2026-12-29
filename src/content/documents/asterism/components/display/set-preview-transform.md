---
title: "Set Preview Transform"
description: "接受 Flow 觸發，設定指定幾何輸出在 Workspace 的暫時預覽位置。"
groupId: display
group: Display
groupOrder: 70
category: "Preview"
order: 180
inputs:
  - name: "In"
    type: "Action"
    description: "觸發一次預覽變換的 Flow 訊號，可連接多個來源。"
  - name: "Target"
    type: "Geometry Tree"
    description: "欲調整預覽的上游幾何輸出，須直接連接一個來源。"
  - name: "Transform"
    type: "Transform"
    description: "套用於該預覽的單一有效仿射矩陣。"
---

## 使用方式

將有幾何預覽的節點輸出接入 Target，Construct Transform 接入 Transform，再將 Flow 的 Trigger 等觸發訊號接入 In。觸發時，指定輸出的整組幾何預覽會按矩陣調整位置、朝向與大小。

變換只作用於暫時預覽，原始幾何資料及其 Bake 結果維持原有座標。Flow 停止時恢復原預覽。

## 相關 Node

[Construct Transform](../transform/construct-transform.md)、[Apply Transform](../transform/apply-transform.md)、[Set Preview Appearance](set-preview-appearance.md)。
