---
title: "Set Curve Control Points"
description: "以新的控制點位置重建來源曲線，保留曲線原有的建構設定。"
groupId: curve
group: Curve
groupOrder: 46
category: "Operations"
order: 590
inputs:
  - name: "Curve"
    type: "Curve"
    description: "要重建的 Line、Polyline、直線段 Wire 或控制點建構 NURBS。"
  - name: "Points"
    type: "Point List"
    description: "按原有順序提供的全部新控制點，數量必須與來源一致。"
outputs:
  - name: "Curve"
    type: "Curve"
    description: "以新控制點重建的曲線，保留來源的 Domain、閉合與次數等適用設定。"
---

## 使用方式

將同一條 Curve 接入 Curve Control Points 與此節點。調整讀出的點位置後接入 Points，例如以 Move 改變控制點的位置。輸出的曲線可獨立 Preview 與 Bake。

直線段 Wire 會以 Polyline 重建，並保留來源的 Domain 與閉合設定。

## 輸入限制

此節點支援具有可編輯控制點的曲線。新點清單必須維持來源控制點數量及正確順序，才能重建有效曲線。

## 相關 Node

[Curve Control Points](curve-control-points.md)、[Move](../transform/move.md)。
