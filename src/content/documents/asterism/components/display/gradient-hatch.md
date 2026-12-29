---
title: "Gradient Hatch"
description: "以頂點色彩網格填滿平面區域，形成指定方向的漸層。"
groupId: display
group: Display
groupOrder: 70
category: "Preview"
order: 150
inputs:
  - name: "Region"
    type: "Geometry"
    description: "界定有效範圍的區域。"
  - name: "Direction (°)"
    type: "Number"
    description: "漸層方向角，以度表示。"
    defaultValue: "0"
  - name: "Start color"
    type: "Color"
    description: "漸層開始端的色彩。"
    defaultValue: "#000000ff"
  - name: "End color"
    type: "Color"
    description: "漸層結束端的色彩。"
    defaultValue: "#ffffffff"
outputs:
  - name: "Mesh"
    type: "Mesh"
    description: "保留區域輪廓、孔洞與頂點漸層色彩的網格。"
---

## 使用方式

接入平面區域，Direction 設定漸層方向角度，Start color 與 End color 指定兩端色彩。透過共用截面運算保留內部孔洞，輸出 Mesh 含頂點 RGBA 色彩。

## 輸入限制

Region 須能形成共平面且有界的區域，可使用封閉曲線、平面曲面或 Cross Section 等相容幾何。
