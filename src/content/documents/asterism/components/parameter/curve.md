---
title: Curve
description: 驗證並傳遞各種 Curve Data Tree，保留原始曲線型別、方向與 Domain，不轉成顯示用折線。
groupId: parameter
group: Parameter
groupOrder: 30
category: Geometry Data
order: 110
inputs:
  - name: Curve
    type: "Curve Tree"
    description: 以 Tree 方式接收 Line、Polyline、Circle 或以正式定義保存的 Curve。
outputs:
  - name: Curve
    type: "Curve Tree"
    description: 通過驗證的原始曲線，預設保留輸入的分支路徑與項目順序。
---

## 使用方式

例如將 Circle 接入 Curve，再連接 Length。不同曲線形式可共用此參數，不必為直線、圓與 NURBS 分別建立傳遞節點。此節點支援 Preview 與 Bake；未接入資料時輸出空 Data Tree。

需要引用 Workspace 曲線時，使用 [Set Curve](set-curve.md)。

## 輸入限制

此節點只驗證與傳遞曲線，不擬合、不取樣，也不將 Mesh 邊線或 BRep 自動轉成 Curve。不符合型別的項目會在原位置留空並標示錯誤，其他通過驗證的資料仍可使用。

通過此參數不代表曲線符合所有後續操作的條件；例如需要封閉或共平面曲線的操作，仍會檢查這些限制。

## 相關 Node

[Set Curve](set-curve.md)、[Geometry](geometry.md)、[Panel](panel.md)。
