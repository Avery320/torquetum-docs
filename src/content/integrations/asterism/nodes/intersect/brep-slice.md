---
title: "Surface Slice"
description: "沿 Direction 等距切片 Surface 或 BRep，輸出原生截線。"
groupId: intersect
group: Intersect
groupOrder: 52
category: "Mathematical"
order: 20
inputs:
  - name: "Shape"
    type: "Surface or BRep"
    description: "單一曲面、殼體或實體。"
  - name: "Step"
    type: "Number"
    description: "相鄰切片平面的間距，必須大於零。"
    defaultValue: "0.1 m"
  - name: "Direction"
    type: "Vector"
    description: "切片平面的法線方向；會單位化。"
    defaultValue: "[0, 1, 0]"
outputs:
  - name: "Sections"
    type: "Curve List"
    description: "核心切片結果中的 Wire，保存為可重建的正式 Curve。"
---

## 使用方式

接入 Surface 或 BRep，指定正 Step 和非零 Direction。元件沿 Direction 的範圍放置平行切片，預設沿世界 +Y。

Sections 依切片順序輸出 Curve 清單。相連的交線會組成開放曲線或封閉輪廓。輸出可 Preview、Bake 或接續 Curve 操作。

## 相關 Node

[Surface Slice In Step Pattern](brep-slice-in-step-pattern.md)、[Section Edge Curves](section-edge-curves.md)、[Split BRep](split-brep.md)。
