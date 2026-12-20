---
title: "Loft"
description: "依 Profiles 順序建立放樣曲面，可設定閉合、週期與參數化方式。"
groupId: surface
group: Surface
groupOrder: 48
category: "Create"
order: 60
inputs:
  - name: "Profiles"
    type: "Curve List"
    description: "依放樣順序排列的至少兩條 Curve；各分支獨立處理。"
  - name: "Closed"
    type: "Boolean"
    description: "沿截面排列方向閉合放樣，不是將每條截面改為封閉。"
    defaultValue: "false"
  - name: "Periodic"
    type: "Boolean"
    description: "使用週期放樣，需同時開啟 Closed。"
    defaultValue: "false"
  - name: "Straight"
    type: "Boolean"
    description: "以直線／ruled 方式連接放樣截面。"
    defaultValue: "false"
  - name: "Periodic Sections"
    type: "Number"
    description: "週期路徑的截面取樣設定，必須為正整數。"
    defaultValue: "10"
  - name: "Tolerance"
    type: "Number"
    description: "非負建模容差，控制項依專案長度單位顯示。"
    defaultValue: "0.000001 m"
  - name: "Parametrization"
    type: "Text"
    description: "選擇截面方向的參數化方式。"
    defaultValue: "kernel-default"
    options: "Kernel Default / Chord Length / Centripetal / Iso Parametric；接線值為 kernel-default / chord-length / centripetal / iso-parametric。"
outputs:
  - name: "Surface"
    type: "Surface List"
    description: "放樣結果的精確曲面。"
---

## 使用方式

至少接入兩條 Curve，依清單順序放樣。所有截面須同為開放或同為封閉。每個面都可直接接 Divide Surface、Evaluate Surface 或 BRep Edges。

Closed 且非 Periodic 時，核心會將第一個截面接回最後。Periodic 路徑依 Periodic Sections 取樣各截面，建立週期中介曲線後放樣。

需要整體拓撲時，可將 Surface 接到 [Source BRep](../brep/source-brep.md)。例如兩個不同高度的圓放樣後，接 `Loft → Source BRep → Cap Holes`，即可對整個外殼補上平面端蓋。封閉結果可接 Volume 量測。 [Cap Holes](../brep/cap-holes.md)

## 輸入限制

Periodic 必須搭配 Closed。Periodic Sections 至少為 1，Tolerance 必須非負且有限。截面拓撲須相容。

不提供 Grasshopper 的 Normal／Loose／Tight 模式，也不自動調整截面順序、反轉方向或對齊接縫。需要先調整截面時，可使用 Reverse Curve 等操作。

## 相關 Node

[Reverse Curve](../curve/reverse-curve.md)、[Deconstruct BRep](../brep/deconstruct-brep.md)、[Extrude](extrude.md)。
