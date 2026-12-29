---
title: "Sweep Solid"
description: "沿 Rail 掃掠封閉 Profile，建立 BRep。"
groupId: brep
group: BRep
groupOrder: 49
category: "Create"
order: 130
inputs:
  - name: "Rail"
    type: "Curve"
    description: "控制掃掠路徑的曲線。"
  - name: "Profile"
    type: "Curve"
    description: "位於 Rail 起點處的封閉輪廓。"
outputs:
  - name: "BRep"
    type: "BRep"
    description: "沿路徑掃掠輪廓所形成的 BRep。"
---

## 使用方式

先建立 Rail，再配置 Profile 的位置與朝向。例如使用沿 Z 軸的 Line 作為 Rail，並在起點的 XY 平面上建立 Circle 作為 Profile。輸出可 Preview 與 Bake，形成有效封閉實體時可接 Volume 量測。

## 輸入限制

Profile 必須封閉，並與 Rail 的起點及方向合理配合。急彎、過大的輪廓或掃掠後自交可能使建構失敗。

## 相關 Node

[Circle](../curve/circle.md)、[Extrude Solid](extrude-solid.md)、[Volume](volume.md)。
