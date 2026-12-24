---
title: "Boundary Surface"
description: "由一組封閉共面曲線建立平面區域，支援孔洞與分離區域。"
groupId: surface
group: Surface
groupOrder: 48
category: "Create"
order: 20
inputs:
  - name: "Boundaries"
    type: "Curve List"
    description: "每個清單包含所有位於同一平面的封閉邊界。"
outputs:
  - name: "Surface"
    type: "Surface List"
    description: "依外框、孔洞與島嶼關係建立的平面曲面清單。"
---

## 使用方式

例如將外側 Rectangle 與位於其內部的 Circle 接入同一清單，可形成含圓孔的平面。多個彼此分離的外框會輸出多張 Surface。巢狀外框與孔洞會依包含關係建立區域，可接入 Area 或 Extrude。

## 輸入限制

邊界須封閉、共面且沒有自交。各邊界須具有有效的包含或分離關係，避免彼此相交或重疊。

## 相關 Node

[Rectangle](../curve/rectangle.md)、[Circle](../curve/circle.md)、[Area](area.md)、[Extrude](extrude.md)、[Region Union](../intersect/region-union.md)。
