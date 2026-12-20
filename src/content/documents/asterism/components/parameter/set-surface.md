---
title: Set Surface
description: 從 Workspace 引用 Surface 或單面 BRep，保留曲面定義與階層路徑。
groupId: parameter
group: Parameter
groupOrder: 30
category: Workspace Reference
order: 200
outputs:
  - name: Surface
    type: "Surface Tree"
    description: 來源的 Surface 或單面 BRep 的唯一 Face，已包含場景變換。
controls:
  - name: Set Selection
    type: Button
    description: 將目前 Workspace 選取的物件及其子物件設為引用來源。
  - name: Clear
    type: Button
    description: 清除引用，不刪除來源物件。
---

## 使用方式

例如將 Plane Surface 的結果 Bake 到 Workspace，選取該物件後按 Set Selection，再連接 [Surface](surface.md) 或曲面操作。支援多選、Preview 與 Bake。

重新計算時會解析來源目前的幾何與場景變換。要改用其他來源，需重新選取並按 Set Selection。

## 輸入限制

多面 BRep 會在原位置留空並回報。可用 Set BRep 取得模型，再用 Deconstruct BRep 選定一張 Face。以 Mesh 保存的匯入模型可用 Set Mesh 引用。 [Set Mesh](set-mesh.md)

會走訪 Workspace 子物件，但不拆解 Geometry Group 資料。完整引用規則見 [Set Geometry](set-geometry.md)。
