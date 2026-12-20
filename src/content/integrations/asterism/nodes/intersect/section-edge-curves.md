---
title: "Section Edge Curves"
description: "取得 Surface／BRep 與 Plane 的精確分段交線。"
groupId: intersect
group: Intersect
groupOrder: 52
category: "Mathematical"
order: 40
inputs:
  - name: "Surface or BRep"
    type: "Surface or BRep"
    description: "正式 Surface 或 BRep；可以是開放面，不要求包含 Solid。"
  - name: "Plane"
    type: "Plane"
    description: "任意正式 Plane，預設 World XY。"
outputs:
  - name: "Curves"
    type: "Curve List"
    description: "每個原生非退化 Section Edge 對應一條精確 Curve；不連接或分群，支援 Preview／Bake。"
---

## 使用方式

接入 Surface 或 BRep 與切片 Plane，輸出精確分段交線。切片範圍依來源幾何決定。

Box 中間切面通常輸出四條 Edge Curves，Cylinder 橫切可輸出一條封閉圓形 Curve；這些都是可重建的精確曲線，不是顯示 Polyline。可直接接 Length、Divide Curve 或 Curve Frame。

## 輸入限制

輸出保留每段交線，不會用端點拼接成完整封閉 Contours。沒有交線時輸出空 list；孤立相切點與退化 Edge 不產生零長曲線。與 Plane 重合的面可能有不同於一般橫切的結果，也不輸出填充區域。

此節點使用預設交線求解容差。

交線索引僅對相同來源與切片 Plane 的結果有效。修改來源後需要重新核對索引。

## 相關 Node

[Surface Slice](brep-slice.md)、[Mesh Slice](mesh-slice.md)。
