---
title: "Offset Curve"
description: "在曲線所在的平面上，依指定距離建立偏移曲線。"
groupId: curve
group: Curve
groupOrder: 46
category: "Operations"
order: 840
inputs:
  - name: "Curve"
    type: "Curve"
    description: "要偏移的平面曲線。"
  - name: "Distance"
    type: "Number"
    description: "沿偏移方向移動的帶正負號距離，使用專案長度單位。"
    defaultValue: "0.1"
  - name: "Plane"
    type: "Plane"
    description: "可選的偏移平面，指定時須與曲線共面。"
  - name: "Corners"
    type: "Text"
    description: "Sharp 以尖角銜接，Round 以圓弧銜接。"
    defaultValue: "Sharp"
    options: "None / Sharp / Round / Smooth / Chamfer。接線值依序為 none / sharp / round / smooth / chamfer。"
outputs:
  - name: "Curves"
    type: "Curve List"
    description: "偏移後的曲線清單。一條來源曲線可能產生多條結果。"
---

## 使用方式

例如 Circle 的 Distance 為正時，半徑增加。較大的向內偏移可能讓曲線退化並回報錯誤。需要保留控制點結構時使用 [Offset Curve Loose](offset-curve-loose.md)。

Corners 支援 None、Sharp、Round、Smooth、Chamfer 五種轉角處理方式，實際結果依曲線輪廓及偏移距離而定。
