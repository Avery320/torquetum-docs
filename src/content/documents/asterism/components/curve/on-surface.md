---
title: "Curve On Surface"
description: "在曲面的正規化 UV 上插值，輸出位於裁切範圍內的曲線。"
groupId: curve
group: Curve
groupOrder: 46
category: "Create"
order: 110
inputs:
  - name: "Surface"
    type: "Surface or BRep"
    description: "曲面。"
  - name: "UV Points"
    type: "Point List"
    description: "以點的 X、Y 儲存的正規化 UV 清單。"
  - name: "Closed"
    type: "Boolean"
    description: "封閉狀態或封閉選項。"
    defaultValue: "false"
outputs:
  - name: "Curves"
    type: "Curve List"
    description: "曲線清單。"
  - name: "Lengths"
    type: "Number List"
    description: "各段長度，使用 Project 長度單位。"
  - name: "Domains"
    type: "Interval List"
    description: "對應的參數區間清單。"
---

## 使用方式

將 Surface 的 UV 座標以 Point 的 X、Y 分量接入 UV Points（Z 不使用）。元件在曲面上連接指定的 UV，Closed 可將路徑閉合。若穿越裁切區域，輸出會依有效區段拆分並回傳各段長度及 Domain。

## 輸入限制

UV 以 [0, 1] 正規化並限制在有效範圍；需可解析的曲面。
