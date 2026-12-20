---
title: Set Plane
description: 從 Workspace 引用來源中篩選正式 Plane，保留其原點與座標軸並輸出 Data Tree。
groupId: parameter
group: Parameter
groupOrder: 30
category: Workspace Reference
order: 170
outputs:
  - name: Plane
    type: "Plane Tree"
    description: 引用來源中符合 Plane 型別的資料，已包含場景變換。
controls:
  - name: Set Selection
    type: Button
    description: 將目前 Workspace 選取的物件及其子物件設為引用來源。
  - name: Clear
    type: Button
    description: 清除引用，不刪除來源物件。
---

## 使用方式

將 Plane 幾何 Bake 到 Workspace，選取該物件後按 Set Selection。Plane 輸出可連接 [Plane](plane.md) 或 Circle 等節點的 Plane 輸入。支援多選、Preview 與 Bake。

節點保留來源引用，重新計算時取得目前幾何與場景變換；選取其他物件後需再次按 Set Selection 才會更換來源。

## 輸入限制

只篩選正式 Plane 幾何。場景中的 Frame、機械手臂 tool_frame 或平面狀 Mesh 不會自動轉成 Plane。

非 Plane 資料與空分支會略過；沒有符合資料時回報錯誤。可走訪 Workspace 子物件，但不拆解 Geometry Group 資料。完整引用規則見 [Set Geometry](set-geometry.md)。
