---
title: Surface
description: 接收 Surface 或單面 BRep，保留曲面定義與 Data Tree。
groupId: parameter
group: Parameter
groupOrder: 30
category: Geometry Data
order: 130
inputs:
  - name: Surface
    type: "Surface Tree"
    description: 以 Tree 方式接收 Surface 或單面 BRep。
outputs:
  - name: Surface
    type: "Surface Tree"
    description: 通過驗證的 Surface，預設保留輸入的分支路徑與項目順序。
---

## 使用方式

例如將 Plane Surface 接入 Surface，再連接 Area。此節點支援 Preview 與 Bake；未接入資料時輸出空 Data Tree。

要引用 Workspace 中保存的正式曲面，使用 [Set Surface](set-surface.md)。

## 輸入限制

單面 BRep 直接輸出其唯一的 Face。多面 BRep 會在原位置留空並標示來源分支與項目，其他有效曲面仍可使用。可先用 Deconstruct BRep 選定一張 Face；Mesh 則可使用 Mesh 節點處理。

## 相關 Node

[Set Surface](set-surface.md)、[BRep](brep.md)、[Mesh](mesh.md)、[Geometry](geometry.md)。
