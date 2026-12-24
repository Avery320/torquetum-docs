---
title: "Extrude"
description: "沿 Direction 擠出 Curve 或單一 Face，建立側面或實體。"
groupId: surface
group: Surface
groupOrder: 48
category: "Create"
order: 100
inputs:
  - name: "Profile"
    type: "Curve, Surface or single-face BRep"
    description: "擠出的來源曲線或單一 Face。"
  - name: "Direction"
    type: "Vector"
    description: "位移向量，大小決定擠出長度，不會先單位化。"
    defaultValue: "[0, 0, 1]"
outputs:
  - name: "Surface"
    type: "Surface List"
    description: "擠出結果的各個曲面，包含原生結果的封口。"
---

## 使用方式

Direction 同時決定方向與長度。例如 `[0, 0, 2]` 表示沿世界 Z 位移 2 公尺。Circle 擠出得到一張側面，Rectangle 擠出得到四張側面。以有界 Surface 作為輪廓時，結果也包含端面與孔洞邊界。

需要查詢整體共用邊或量測封閉實體時，可將 Surface 接到 [Source BRep](../brep/source-brep.md)。

## 輸入限制

Direction 必須是有限的非零向量。使用多面 BRep 時，可先以 Deconstruct BRep 選定一張 Face。

## 相關 Node

[Loft](loft.md)、[Deconstruct BRep](../brep/deconstruct-brep.md)、[Area](area.md)。
