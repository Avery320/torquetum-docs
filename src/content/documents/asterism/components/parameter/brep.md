---
title: BRep
description: 驗證並傳遞 BRep Data Tree，保留正式模型定義，不重新建模或轉成 Mesh。
groupId: parameter
group: Parameter
groupOrder: 30
category: Geometry Data
order: 140
inputs:
  - name: BRep
    type: "BRep Tree"
    description: 以 Tree 方式接收專案正式的 BRep 幾何。
outputs:
  - name: BRep
    type: "BRep Tree"
    description: 通過驗證的 BRep，預設保留輸入的分支路徑與項目順序。
---

## 使用方式

例如將 Center Box 的輸出接入 BRep，再連接 Mesh BRep 或 Deconstruct BRep。此節點支援 Preview 與 Bake；未接入資料時輸出空 Data Tree。

要引用 Workspace 中保存的 BRep，使用 [Set BRep](set-brep.md)。

## 輸入限制

只接受正式 BRep 幾何，不會將 Mesh 轉成 BRep，也不會將 Surface 自動封閉為實體。不符合型別的項目會在原位置留空並標示錯誤，其他通過驗證的資料仍可使用。

此節點不檢查後續每種操作的條件；需要封閉 Solid 等條件時，仍由相應操作驗證。

## 相關 Node

[Set BRep](set-brep.md)、[Surface](surface.md)、[Mesh](mesh.md)、[Geometry](geometry.md)。
