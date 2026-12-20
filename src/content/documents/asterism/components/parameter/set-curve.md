---
title: Set Curve
description: 從 Workspace 引用來源中篩選正式 Curve，保留曲線形式與階層路徑並輸出 Data Tree。
groupId: parameter
group: Parameter
groupOrder: 30
category: Workspace Reference
order: 180
outputs:
  - name: Curve
    type: "Curve Tree"
    description: 引用來源中的 Line、Polyline、Circle 或其他正式 Curve，已包含場景變換。
controls:
  - name: Set Selection
    type: Button
    description: 將目前 Workspace 選取的物件及其子物件設為引用來源。
  - name: Clear
    type: Button
    description: 清除引用，不刪除來源物件。
---

## 使用方式

選取 Workspace 曲線或包含曲線的模型／圖層群組，按 Set Selection，再接到 [Curve](curve.md) 或後續曲線操作。支援多選、Preview 與 Bake。

例如將 Circle Bake 到 Workspace，再選取該物件設定引用。來源幾何與場景變換更新後，重新計算會使用目前資料；更換來源需再次按 Set Selection。

## 輸入限制

非 Curve 資料與空分支會略過；沒有符合資料時回報錯誤。不會自動取得 BRep 邊線，也不會將 Mesh 邊線擬合成 Curve。

`.3dm` 匯入後若保存為 Polyline，這裡取得的仍是 Polyline，不會還原為原始 NURBS。會走訪 Workspace 子物件，但不拆解 Geometry Group 資料。完整引用規則見 [Set Geometry](set-geometry.md)。
